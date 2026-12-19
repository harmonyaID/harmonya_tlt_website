'use client'
import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { formatDateOnly } from '@/helper/formatDate.helper'
// create quote lewat server (hindari CORS Guesty)
import { addQuoteGuestyServerV2 } from '@/service/api/guesty/server/guestyServerV2.api'
import {
    GuestyBooking,
    parseQuote,
    saveBooking,
} from '@/helper/guestyBooking.helper'
import { PAYMENT_PATH } from '@/config/pagePath.config'
import { pushToDataLayer } from '@/helper/gtm.helper'
import {
    GTM_PROPERTY_GUESTY_BEGIN_BOOKING,
    GTM_PROPERTY_VARIENAT_GUESTY_BEGIN_BOOKING,
    GTM_GUESTY_ACTION_AVAILABLE,
    GTM_GUESTY_ACTION_BOOK_NOW,
    GTM_GUESTY_ACTION_CHECK_AVAILABILITY,
    GTM_GUESTY_ACTION_UNAVAILABLE,
} from '@/config/gtm.config'
import { pushGuestyBookingEvent } from '@/helper/gtmGuestyBooking.helper'

export type BookingVariantOption = {
    guestyId: string
    nickname: string
    guests?: number | null // kapasitas maksimal tamu (dari API)
    slug?: string // slug variant, untuk event GTM
    // true -> pilihan ini property itu sendiri (bukan variant)
    isProperty?: boolean
    [key: string]: any
}

// permintaan memilih property dari luar form (klik accommodation).
// `at` berubah setiap klik -> klik property yang sama tetap terdeteksi
export type BookingVariantSelect = {
    guestyId: string
    at: number
}

// - Property variant detail : listing langsung dari `propertyId` (guestyId variant)
// - Property detail         : `variants` diisi -> tamu WAJIB memilih property dulu
const usePropertyVariantBooking = (
    propertyId: string | number = '',
    propertyName: string = '',
    {
        variants,
        maxGuests,
        selectVariant,
        propertyVariant,
    }: {
        variants?: BookingVariantOption[]
        maxGuests?: number | null
        selectVariant?: BookingVariantSelect | null
        // detail property variant (halaman variant), untuk event GTM
        propertyVariant?: any
    } = {},
) => {
    const router = useRouter()
    const [formRequest, setFormRequest] = useState({
        variantId: '',
        fromDate: '',
        toDate: '',
        guest: '',
        couponCode: '',
    })
    const [booking, setBooking] = useState<GuestyBooking | null>(null)
    const [error, setError] = useState('')
    const [isLoading, setIsLoading] = useState<boolean>(false)

    // klik accommodation -> property otomatis terpilih di form
    // (penyesuaian state saat render, bukan di useEffect)
    // true setelah tamu mulai mengisi form / memilih accommodation
    const [isTouched, setIsTouched] = useState(false)

    const [selectedAt, setSelectedAt] = useState(0)
    if (selectVariant?.at && selectVariant.at !== selectedAt) {
        setSelectedAt(selectVariant.at)
        setIsTouched(true)
        if (selectVariant.guestyId !== formRequest.variantId) {
            // ketersediaan tiap property berbeda -> tanggal dipilih ulang
            setFormRequest((prev) => ({
                ...prev,
                variantId: selectVariant.guestyId,
                fromDate: '',
                toDate: '',
            }))
            setBooking(null)
            setError('')
        }
    }

    const isSelectVariant = Array.isArray(variants)
    // hanya 1 pilihan -> otomatis terpilih
    const variantId =
        formRequest.variantId ||
        (variants?.length === 1 ? variants[0].guestyId : '')
    const selectedVariant = isSelectVariant
        ? variants.find((v) => v.guestyId === variantId) || null
        : null

    const listingId = isSelectVariant
        ? selectedVariant?.guestyId || ''
        : String(propertyId || '')
    const listingName = isSelectVariant
        ? selectedVariant?.nickname || ''
        : propertyName
    const guestLimit = isSelectVariant
        ? selectedVariant?.guests || null
        : maxGuests || null

    // ---------- GTM ----------
    // yang dibooking selalu sebuah listing: property variant (halaman variant
    // / accommodation yang dipilih) atau, bila property tidak punya variant,
    // property itu sendiri
    const gtmProperty = isSelectVariant ? selectedVariant : propertyVariant
    const gtmSlug: string = isSelectVariant
        ? selectedVariant?.slug || ''
        : propertyVariant?.seo?.slug || ''
    const isPropertyVariant = !(isSelectVariant && selectedVariant?.isProperty)

    // begin booking: sekali, saat tamu mulai mengisi form dan property
    // (variant) yang dibooking sudah diketahui
    const isStartBooking = useRef(false)
    useEffect(() => {
        if (!isTouched || isStartBooking.current || !gtmSlug) return
        isStartBooking.current = true

        pushToDataLayer({
            event:
                (isPropertyVariant
                    ? GTM_PROPERTY_VARIENAT_GUESTY_BEGIN_BOOKING
                    : GTM_PROPERTY_GUESTY_BEGIN_BOOKING) + gtmSlug,
            property: gtmProperty,
        })
    }, [isTouched, gtmSlug])

    const _handleChange = (name, value) => {
        setIsTouched(true)
        setBooking(null) // input berubah -> quote lama tidak valid lagi
        setError('')
        setFormRequest((prev) => ({
            ...prev,
            // ganti property -> tanggal dipilih ulang (ketersediaan berbeda)
            ...(name === 'variantId' && value !== prev.variantId
                ? { fromDate: '', toDate: '' }
                : {}),
            [name]: value,
        }))
    }

    const _handleSubmit = () => {
        const checkIn = formatDateOnly(formRequest.fromDate)
        const checkOut = formatDateOnly(formRequest.toDate)
        const guests = Number(formRequest.guest) || 0
        const couponCode = formRequest.couponCode.trim()

        if (isSelectVariant && !selectedVariant)
            return setError('Please select a property first.')
        if (!listingId)
            return setError('Property is not available for booking.')
        if (!checkIn || !checkOut || guests < 1)
            return setError('Please select check-in, check-out and guests.')
        if (guestLimit && guests > guestLimit)
            return setError(
                `This property accommodates up to ${guestLimit} guests.`,
            )

        setIsLoading(true)
        setError('')
        setBooking(null)

        // GTM: tamu klik Check Availability (input sudah lengkap)
        const gtmBase = {
            slug: gtmSlug,
            isPropertyVariant,
            property: { guestyId: listingId, name: listingName },
        }
        const gtmSearch = {
            checkIn,
            checkOut,
            guests,
            hasPromoCode: !!couponCode,
        }
        pushGuestyBookingEvent(GTM_GUESTY_ACTION_CHECK_AVAILABILITY, {
            ...gtmBase,
            booking: gtmSearch,
        })

        // quote = cek ketersediaan + harga (preview)
        addQuoteGuestyServerV2({
            listingId,
            checkInDateLocalized: checkIn,
            checkOutDateLocalized: checkOut,
            guestsCount: guests,
            source: '',
            // kode promo (coupon Guesty) hanya dikirim bila diisi
            ...(couponCode ? { couponCode } : {}),
        })
            .then((res) => {
                const result = parseQuote(res?.data, {
                    listingId,
                    propertyName: listingName,
                    guests,
                    checkIn,
                    checkOut,
                    couponCode,
                })
                if (!result) {
                    setError('These dates are not available for booking.')
                    pushGuestyBookingEvent(GTM_GUESTY_ACTION_UNAVAILABLE, {
                        ...gtmBase,
                        booking: gtmSearch,
                        reason: 'not_available',
                    })
                }
                // slug ikut disimpan -> dipakai event GTM "booked" di payment
                else {
                    setBooking({
                        ...result,
                        propertySlug: gtmSlug,
                        isPropertyVariant,
                    })
                    // GTM: tanggal tersedia + harga tampil
                    pushGuestyBookingEvent(GTM_GUESTY_ACTION_AVAILABLE, {
                        ...gtmBase,
                        booking: {
                            ...gtmSearch,
                            nights: result.nights,
                            total: result.total,
                            discount: result.discount || 0,
                            currency: result.currency,
                        },
                    })
                }
            })
            .catch((err) => {
                // GTM: cek ketersediaan gagal (promo salah / error Guesty)
                pushGuestyBookingEvent(GTM_GUESTY_ACTION_UNAVAILABLE, {
                    ...gtmBase,
                    booking: gtmSearch,
                    reason:
                        err?.response?.data?.error?.code ===
                        'ERR_COUPON_NOT_VALID'
                            ? 'invalid_promo_code'
                            : 'error',
                })

                // kode promo salah / tidak berlaku untuk property & tanggal ini
                if (err?.response?.data?.error?.code === 'ERR_COUPON_NOT_VALID')
                    return setError(
                        `Promo code "${couponCode}" is not valid for this property or these dates.`,
                    )

                setError(
                    err?.response?.data?.error?.message ||
                        err?.response?.data?.message ||
                        'Unable to get the price. Please try other dates.',
                )
            })
            .finally(() => setIsLoading(false))
    }

    const _handleBookNow = () => {
        if (!booking) return

        // GTM: tamu klik Book Now -> lanjut ke halaman payment
        pushGuestyBookingEvent(GTM_GUESTY_ACTION_BOOK_NOW, {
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
        })

        saveBooking(booking)
        router.push(PAYMENT_PATH)
    }

    return {
        formRequest,
        variantId,
        listingId,
        selectedVariant,
        isSelectVariant,
        listingName,
        guestLimit,
        booking,
        error,
        isLoading,
        _handleChange,
        _handleSubmit,
        _handleBookNow,
    }
}

export default usePropertyVariantBooking
