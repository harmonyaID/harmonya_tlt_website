'use client'
import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import useNestedFormHook from '@/hook/base/useNestedForm.hook'
import {
    BOOKING_STORAGE_KEY,
    GuestyBooking,
    clearBooking,
    GuestyBookingResult,
    isQuoteExpired,
    parseQuote,
    saveBookingResult,
} from '@/helper/guestyBooking.helper'
// sama seperti create quote: Bearer Token dinamis via /guesty-open-api (tanpa CORS)
import {
    addGuestGuestyServerV2,
    addReservationFromQuoteGuestyServerV2,
    getPaymentProviderListingGuestyServerV2,
    getQuoteGuestyServerV2,
    getReservationGuestyServerV2,
} from '@/service/api/guesty/server/guestyServerV2.api'
import { THANK_YOU_GUESTY } from '@/config/pagePath.config'
import useSessionStorageJson from '@/hook/useSessionStorageJson.hook'
import { pushToDataLayer } from '@/helper/gtm.helper'
import {
    GTM_PROPERTY_GUESTY_BOOKED,
    GTM_PROPERTY_VARIENAT_GUESTY_BOOKED,
} from '@/config/gtm.config'
import {
    GTM_GUESTY_ACTION_PAYMENT_FAILED,
    GTM_GUESTY_ACTION_PAYMENT_SUBMIT,
    GTM_GUESTY_ACTION_PAYMENT_VIEW,
} from '@/config/gtm.config'
import { pushGuestyBookingEvent } from '@/helper/gtmGuestyBooking.helper'

// SDK GuestyPay wajib dimuat dari pay.guesty.com (PCI), tidak boleh di-bundle
// Docs: https://github.com/guestyorg/tokenization-js/wiki/v3-Integration
const TOKENIZATION_SCRIPT = 'https://pay.guesty.com/tokenization/v3/init.js'
export const CARD_CONTAINER_ID = 'guesty-tokenization-container'

const initForm = {
    firstName: '',
    email: '',
    phone: '',
    specialRequest: '',
    paymentMethod: 'credit_card', // 'credit_card' | 'bank_transfer'
    isAcceptPolicy: false,
    isAcceptPromo: false,
}

const loadTokenizationSdk = (): Promise<any> =>
    new Promise((resolve, reject) => {
        const w = window as any
        if (w.guestyTokenization) return resolve(w.guestyTokenization)

        const existing = document.querySelector(
            `script[src="${TOKENIZATION_SCRIPT}"]`,
        )
        const script =
            (existing as HTMLScriptElement) || document.createElement('script')

        script.addEventListener('load', () =>
            w.guestyTokenization
                ? resolve(w.guestyTokenization)
                : reject(new Error('Payment form failed to load')),
        )
        script.addEventListener('error', () =>
            reject(new Error('Payment form failed to load')),
        )

        if (!existing) {
            script.src = TOKENIZATION_SCRIPT
            script.async = true
            document.head.appendChild(script)
        }
    })

const splitName = (full: string) => {
    const parts = full.trim().split(/\s+/)
    const firstName = parts[0] || ''
    return { firstName, lastName: parts.slice(1).join(' ') || firstName }
}

const apiError = (err: any, fallback = 'Something went wrong.') =>
    err?.response?.data?.error?.message ||
    err?.response?.data?.message ||
    err?.message ||
    fallback

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

const round2 = (v: number) => Math.round(v * 100) / 100

// ---------------------------------------------------------------------
// Pembayaran kartu DITAGIH OLEH GUESTY, bukan oleh website.
// Kartu sudah terhubung ke quote saat tokenisasi GuestyPay; begitu reservasi
// dibuat, Guesty menagih sesuai aturan pembayaran listing (mis. lunas, atau
// deposit 50% sekarang + sisanya nanti). Website hanya membaca hasilnya.
// Jangan menagih lagi dari website -> tamu bisa tertagih dua kali.
// ---------------------------------------------------------------------
const FAILED_STATUSES = ['FAILED', 'ERROR', 'CANCELLED', 'DECLINED']
// jeda antar pengecekan, total ±30 detik
const CHARGE_POLL_DELAYS = [
    1500, 2000, 2500, 3000, 3000, 3500, 4000, 5000, 5000,
]

const isDueNow = (p: any) =>
    !p?.shouldBePaidAt ||
    new Date(p.shouldBePaidAt).getTime() <= Date.now() + 60 * 1000

// baca tagihan Guesty pada reservasi
const readGuestyCharge = (reservation: any) => {
    const money = reservation?.money || {}
    const payments: any[] = (
        Array.isArray(money.payments) ? money.payments : []
    ).filter((p) => !p?.isSecurityDeposit && !p?.isAuthorizationHold)

    const succeeded = payments.filter((p) => p?.status === 'SUCCEEDED')
    const pendingAuth = payments.find((p) => p?.status === 'PENDING_AUTH')
    const failed = payments.filter(
        (p) => FAILED_STATUSES.includes(p?.status) && isDueNow(p),
    )
    const dueNowPending = payments.filter(
        (p) =>
            !['SUCCEEDED', 'PENDING_AUTH', ...FAILED_STATUSES].includes(
                p?.status,
            ) && isDueNow(p),
    )

    const total = round2(
        Number(money.subTotalPrice || 0) + Number(money.totalTaxes || 0),
    )
    const amountPaid = round2(
        succeeded.reduce((sum, p) => sum + Number(p?.amount || 0), 0),
    )

    let state: 'paid' | 'pending_auth' | 'failed' | 'waiting' | 'scheduled'
    if (succeeded.length && !dueNowPending.length) state = 'paid'
    else if (pendingAuth) state = 'pending_auth'
    else if (failed.length && !dueNowPending.length) state = 'failed'
    else if (dueNowPending.length || !payments.length) state = 'waiting'
    else state = 'scheduled' // semua tagihan dijadwalkan nanti

    const lastFailed = failed[failed.length - 1]
    const failedReason =
        lastFailed?.error?.message ||
        (typeof lastFailed?.error === 'string' ? lastFailed.error : '') ||
        lastFailed?.attempts?.[lastFailed.attempts.length - 1]?.payload
            ?.ProcessorResult?.ResponseDescription ||
        ''

    return {
        state,
        total,
        amountPaid,
        authenticationUrl:
            pendingAuth?.authenticationRequiredData?.authenticationUrl || '',
        failedReason,
    }
}

// tunggu Guesty selesai menagih (status berhenti di paid/failed/3DS/terjadwal)
const waitForGuestyCharge = async (reservationId: string) => {
    let charge = readGuestyCharge(null)
    for (const delay of CHARGE_POLL_DELAYS) {
        await sleep(delay)
        try {
            const res: any = await getReservationGuestyServerV2(reservationId)
            charge = readGuestyCharge(res?.data)
        } catch {
            // coba lagi di putaran berikutnya
        }
        if (charge.state !== 'waiting') break
    }
    return charge
}

const usePaymentBook = () => {
    const router = useRouter()
    const [formRequest, setFormRequest] = useState<any>({ ...initForm })
    const nestedForm = useNestedFormHook(formRequest, setFormRequest)

    // booking (quote) yang dipilih di halaman property, isReady = sessionStorage sudah dibaca
    const { value: booking, isReady } =
        useSessionStorageJson<GuestyBooking>(BOOKING_STORAGE_KEY)
    const [providerId, setProviderId] = useState('')
    const [isCardFormReady, setIsCardFormReady] = useState(false)
    const [isCardValid, setIsCardValid] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')
    // reservasi sudah dibuat tapi tagihan kartu Guesty gagal -> form dikunci
    // (tidak ada "coba lagi" otomatis supaya tamu tidak tertagih dua kali)
    const [lockedReservation, setLockedReservation] = useState({
        reservationId: '',
        confirmationCode: '',
    })
    const sdkRef = useRef<any>(null)

    const isCard = formRequest.paymentMethod === 'credit_card'
    const isExpired = isQuoteExpired(booking)

    // ---------- GTM (hanya dataLayer, tidak mengubah alur Guesty) ----------
    const _pushGtm = (action: string, extra: Record<string, any> = {}) => {
        if (!booking) return
        pushGuestyBookingEvent(action, {
            slug: booking.propertySlug || '',
            isPropertyVariant: booking.isPropertyVariant !== false,
            property: {
                guestyId: booking.listingId,
                name: booking.propertyName,
            },
            booking: {
                checkIn: booking.checkIn,
                checkOut: booking.checkOut,
                nights: booking.nights,
                guests: booking.guests,
                total: booking.total,
                discount: booking.discount || 0,
                currency: booking.currency,
                hasPromoCode: !!booking.couponCode,
            },
            ...extra,
        })
    }

    // halaman payment dibuka dengan booking yang valid (sekali)
    const isPaymentViewed = useRef(false)
    useEffect(() => {
        if (!isReady || !booking || isPaymentViewed.current) return
        isPaymentViewed.current = true
        _pushGtm(GTM_GUESTY_ACTION_PAYMENT_VIEW)
    }, [isReady, booking?.quoteId])

    // Payment provider listing (dibutuhkan form kartu GuestyPay)
    useEffect(() => {
        if (!booking?.listingId) return
        getPaymentProviderListingGuestyServerV2(booking.listingId)
            .then((res: any) => {
                const id = res?.data?.paymentProviderId || ''
                if (!id)
                    setError(
                        'Online card payment is not available for this property. Please choose bank transfer.',
                    )
                setProviderId(id)
            })
            .catch((err) =>
                setError(
                    apiError(err, 'Online payment is currently unavailable.'),
                ),
            )
    }, [booking?.listingId])

    // Render form kartu GuestyPay (iframe) saat metode = credit card
    useEffect(() => {
        if (!isCard || !providerId) return
        let cancelled = false

        loadTokenizationSdk()
            .then(async (sdk) => {
                if (cancelled) return
                sdkRef.current = sdk
                await sdk.render({
                    containerId: CARD_CONTAINER_ID,
                    providerId,
                    onStatusChange: (valid: boolean) => setIsCardValid(valid),
                })
                if (!cancelled) setIsCardFormReady(true)
            })
            .catch((err) => {
                if (!cancelled)
                    setError(err?.message || 'Payment form failed to load')
            })

        return () => {
            cancelled = true
            setIsCardFormReady(false)
            setIsCardValid(false)
            try {
                sdkRef.current?.destroy?.()
            } catch {}
        }
    }, [isCard, providerId])

    const _validate = () => {
        if (isExpired)
            return 'Your price quote has expired. Please search your dates again.'
        if (!formRequest.firstName.trim()) return 'Please enter your name.'
        if (!formRequest.email.trim()) return 'Please enter your email.'
        if (!formRequest.phone) return 'Please enter your phone number.'
        if (!formRequest.isAcceptPolicy)
            return 'Please accept the Privacy Policy and Terms.'
        if (isCard && !providerId)
            return 'Online card payment is not available. Please choose bank transfer.'
        if (isCard && (!isCardFormReady || !isCardValid))
            return 'Please complete your card details.'
        return ''
    }

    const _finish = (result: {
        status: GuestyBookingResult['status']
        reservationId: string
        confirmationCode?: string
        total: number
        amountPaid?: number
    }) => {
        if (!booking) return

        // GTM: booking berhasil dibuat (property variant / property Guesty).
        // Data tamu (nama, email, telepon) sengaja tidak dikirim.
        pushToDataLayer({
            event:
                (booking.isPropertyVariant === false
                    ? GTM_PROPERTY_GUESTY_BOOKED
                    : GTM_PROPERTY_VARIENAT_GUESTY_BOOKED) +
                (booking.propertySlug || ''),
            property: {
                guestyId: booking.listingId,
                name: booking.propertyName,
                slug: booking.propertySlug || '',
            },
            booking: {
                status: result.status,
                reservationId: result.reservationId,
                confirmationCode: result.confirmationCode || '',
                checkIn: booking.checkIn,
                checkOut: booking.checkOut,
                nights: booking.nights,
                guests: booking.guests,
                total: result.total,
                amountPaid: result.amountPaid ?? 0,
                currency: booking.currency,
            },
        })

        saveBookingResult({
            status: result.status,
            reservationId: result.reservationId,
            confirmationCode: result.confirmationCode,
            propertyName: booking.propertyName,
            checkIn: booking.checkIn,
            checkOut: booking.checkOut,
            total: result.total,
            amountPaid: result.amountPaid,
            currency: booking.currency,
        })
        clearBooking()
        router.push(THANK_YOU_GUESTY)
    }

    // tagihan kartu Guesty gagal setelah reservasi dibuat
    const _paymentFailed = (
        reservationId: string,
        confirmationCode: string,
        message?: string,
    ) => {
        setLockedReservation({ reservationId, confirmationCode })
        setError(
            (message
                ? message + ' '
                : 'Your card payment was not successful. ') +
                (confirmationCode
                    ? `Your booking (${confirmationCode}) has been created and our team will contact you to complete the payment.`
                    : 'Our team will contact you to complete the payment.'),
        )
        setIsLoading(false)
        // GTM: reservasi sudah dibuat, pembayaran kartu gagal
        _pushGtm(GTM_GUESTY_ACTION_PAYMENT_FAILED, {
            paymentMethod: formRequest.paymentMethod,
            stage: 'payment',
            reservationId,
        })
    }

    const _handleSubmit = async () => {
        if (!booking || isLoading || lockedReservation.reservationId) return

        const invalid = _validate()
        if (invalid) return setError(invalid)

        setIsLoading(true)
        setError('')

        // GTM: tamu klik Pay / Book Now (form sudah valid)
        _pushGtm(GTM_GUESTY_ACTION_PAYMENT_SUBMIT, {
            paymentMethod: formRequest.paymentMethod,
            isRetry: false,
        })

        const { firstName, lastName } = splitName(formRequest.firstName)
        const guest = {
            firstName,
            lastName,
            email: formRequest.email.trim(),
            phone: formRequest.phone,
        }

        try {
            // 1. Ambil ulang quote -> pastikan masih valid & pakai harga terbaru
            const quoteRes: any = await getQuoteGuestyServerV2(booking.quoteId)
            const quote = quoteRes?.data
            if (quote?.status && quote.status !== 'valid')
                throw new Error(
                    'Your price quote has expired. Please search your dates again.',
                )
            const latest = parseQuote(quote, {
                listingId: booking.listingId,
                propertyName: booking.propertyName,
                guests: booking.guests,
                checkIn: booking.checkIn,
                checkOut: booking.checkOut,
                couponCode: booking.couponCode,
            })
            if (!latest) throw new Error('These dates are no longer available.')
            const amount = Math.round(latest.total * 100) / 100

            // 2. Tokenisasi kartu di iframe GuestyPay (data kartu tidak lewat kode kita).
            //    method default 'verify' -> verifikasi 3DS dilakukan di tahap ini.
            let cardToken = ''
            if (isCard) {
                const pm = await sdkRef.current.submit({
                    amount,
                    currency: latest.currency,
                    listingId: booking.listingId,
                    quoteId: booking.quoteId,
                    guest,
                })
                cardToken = pm?._id
                if (!cardToken) throw new Error('Card could not be verified.')
            }

            // 3. Guest (Guesty otomatis memakai guest lama jika email sama)
            const guestRes: any = await addGuestGuestyServerV2(guest)
            const guestId = guestRes?.data?._id
            if (!guestId) throw new Error('Unable to create guest.')

            // 4. Reservasi dari quote. Untuk kartu, Guesty langsung menagih
            //    kartu (hasil tokenisasi langkah 2) sesuai aturan pembayaran
            //    listing -> website TIDAK menagih sendiri.
            const reservationRes: any =
                await addReservationFromQuoteGuestyServerV2({
                    quoteId: booking.quoteId,
                    ...(latest.ratePlanId
                        ? { ratePlanId: latest.ratePlanId }
                        : {}),
                    guestId,
                    // kartu -> confirmed (Guesty menagih)
                    // transfer bank -> ditahan (reserved) 48 jam
                    status: isCard ? 'confirmed' : 'reserved',
                    ...(isCard ? {} : { reservedUntil: 48 }),
                    ignoreCalendar: false,
                    ignoreTerms: false,
                    ignoreBlocks: false,
                })
            const reservationId =
                reservationRes?.data?.reservationId || reservationRes?.data?._id
            const confirmationCode =
                reservationRes?.data?.confirmationCode || ''
            if (!reservationId) throw new Error('Unable to create reservation.')

            if (!isCard) {
                return _finish({
                    status: 'reserved',
                    reservationId,
                    confirmationCode,
                    total: amount,
                })
            }

            // 5. Tunggu hasil tagihan Guesty
            const charge = await waitForGuestyCharge(reservationId)
            const result = {
                reservationId,
                confirmationCode,
                // total & yang ditagih mengikuti Guesty (sumber kebenaran)
                total: charge.total || amount,
                amountPaid: charge.amountPaid,
            }

            switch (charge.state) {
                case 'paid':
                    return _finish({ ...result, status: 'paid' })
                case 'failed':
                    return _paymentFailed(
                        reservationId,
                        confirmationCode,
                        charge.failedReason
                            ? `Your card payment was declined (${charge.failedReason}).`
                            : 'Your card payment was declined.',
                    )
                case 'pending_auth':
                    // bank minta autentikasi tambahan (3DS)
                    if (charge.authenticationUrl)
                        window.open(
                            charge.authenticationUrl,
                            '_blank',
                            'noopener',
                        )
                    return _finish({ ...result, status: 'pending_auth' })
                default:
                    // masih diproses / dijadwalkan Guesty -> konfirmasi via email
                    return _finish({ ...result, status: 'processing' })
            }
        } catch (err: any) {
            setError(apiError(err, 'Something went wrong. Please try again.'))
            setIsLoading(false)
            // GTM: gagal sebelum reservasi / pembayaran selesai
            _pushGtm(GTM_GUESTY_ACTION_PAYMENT_FAILED, {
                paymentMethod: formRequest.paymentMethod,
                stage: 'booking',
            })
        }
    }

    return {
        formRequest,
        setFormRequest,
        _handleChange: nestedForm.__handleChange,
        _handleSubmit,
        booking,
        isReady,
        isCard,
        isExpired,
        isLocked: !!lockedReservation.reservationId,
        isLoading,
        error,
    }
}

export default usePaymentBook
