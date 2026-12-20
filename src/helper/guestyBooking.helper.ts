// Helper booking Guesty: ambil harga dari quote + simpan pilihan booking
// antar halaman (detail property -> payment).

export const BOOKING_STORAGE_KEY = 'tlt_guesty_booking'

export interface GuestyBooking {
    quoteId: string
    ratePlanId: string
    expiresAt?: string
    listingId: string
    propertyName: string
    checkIn: string // YYYY-MM-DD
    checkOut: string // YYYY-MM-DD
    guests: number
    nights: number
    currency: string
    accommodation: number
    fees: number
    taxes: number
    total: number
    // kode promo (coupon Guesty) yang dipakai saat membuat quote
    couponCode?: string
    // potongan harga dari kode promo (nilai positif), 0 bila tidak ada
    discount?: number
    // untuk event GTM (begin booking / booked)
    propertySlug?: string
    // true = property variant, false = property (listing milik property)
    isPropertyVariant?: boolean
}

const num = (v: any) => Number(v) || 0

// Lokasi object money berbeda antara guide & schema Guesty, jadi cek semua:
// - guide Open API : ratePlans[].money.money
// - schema         : ratePlans[].money / ratePlans[].ratePlan.money
const getPlanMoney = (plan: any) =>
    plan?.money?.money ||
    plan?.ratePlan?.money?.money ||
    (plan?.money?.fareAccommodation !== undefined ? plan.money : null) ||
    (plan?.ratePlan?.money?.fareAccommodation !== undefined
        ? plan.ratePlan.money
        : null)

const countNights = (checkIn: string, checkOut: string) => {
    const diff =
        (new Date(checkOut).getTime() - new Date(checkIn).getTime()) / 86400000
    return Number.isFinite(diff) ? Math.max(1, Math.round(diff)) : 1
}

const round2 = (v: number) => Math.round(v * 100) / 100

// coupon yang benar-benar diterapkan Guesty pada quote (`quote.coupons`)
const getQuoteCouponCode = (quote: any): string => {
    const first = Array.isArray(quote?.coupons) ? quote.coupons[0] : null
    if (!first) return ''
    if (typeof first === 'string') return first
    return String(first.code || first.couponCode || first.name || '')
}

// diskon yang ditulis Guesty secara eksplisit (nilai positif)
const getExplicitDiscount = (money: any): number => {
    const direct = Math.abs(num(money?.fareAccommodationDiscount))
    if (direct > 0) return round2(direct)

    const items: any[] = Array.isArray(money?.invoiceItems)
        ? money.invoiceItems
        : []
    const negative = items
        .filter((it) => num(it?.amount) < 0)
        .reduce((sum, it) => sum + Math.abs(num(it.amount)), 0)
    return round2(negative)
}

// Ambil rate plan pertama yang available dari response POST/GET /quotes
export const parseQuote = (
    quote: any,
    extra: {
        listingId: string
        propertyName: string
        guests: number
        checkIn?: string
        checkOut?: string
        couponCode?: string
    },
): GuestyBooking | null => {
    const plans: any[] = quote?.rates?.ratePlans || []
    const plan = plans.find((p) => !p?.notApplicable) || null
    const money = getPlanMoney(plan)

    if (!quote?._id || !plan || !money) return null

    const stay = quote?.stay?.[0] || {}
    const checkIn =
        quote.checkInDateLocalized ||
        stay.checkInDateLocalized ||
        extra.checkIn ||
        ''
    const checkOut =
        quote.checkOutDateLocalized ||
        stay.checkOutDateLocalized ||
        extra.checkOut ||
        ''

    // Total ke tamu = subtotal (akomodasi + fee) + pajak
    const subTotal = num(money.subTotalPrice)
    const taxes = num(money.totalTaxes)
    const fees = num(money.totalFees)

    // Kode promo: total tetap mengikuti Guesty (subTotalPrice sudah dipotong).
    // Potongan dibaca dari selisih harga, atau dari field diskon Guesty bila
    // `fareAccommodation` ternyata sudah harga setelah diskon.
    const couponCode = getQuoteCouponCode(quote) || extra.couponCode || ''
    let accommodation = num(money.fareAccommodation)
    let discount = 0
    if (couponCode) {
        const derived = round2(accommodation + fees - subTotal)
        const explicit = getExplicitDiscount(money)
        if (derived > 0) discount = derived
        else if (explicit > 0) {
            discount = explicit
            // baris harga harus tetap berjumlah sama dengan total
            accommodation = round2(subTotal - fees + explicit)
        }
    }

    return {
        quoteId: quote._id,
        ratePlanId: plan.ratePlan?._id || plan.money?.rateId || '',
        expiresAt: quote.expiresAt,
        listingId: extra.listingId,
        propertyName: extra.propertyName,
        checkIn,
        checkOut,
        guests: extra.guests,
        nights: countNights(checkIn, checkOut),
        currency: money.currency || 'USD',
        accommodation,
        fees,
        taxes,
        total: subTotal + taxes,
        couponCode,
        discount,
    }
}

export const isQuoteExpired = (booking: { expiresAt?: string } | null) =>
    !!booking?.expiresAt && new Date(booking.expiresAt).getTime() <= Date.now()

export const formatMoney = (value: number, currency = 'USD') => {
    try {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency,
        }).format(value)
    } catch {
        return `${currency} ${value.toFixed(2)}`
    }
}

export const saveBooking = (booking: GuestyBooking) => {
    try {
        sessionStorage.setItem(BOOKING_STORAGE_KEY, JSON.stringify(booking))
    } catch {}
}

export const loadBooking = (): GuestyBooking | null => {
    try {
        const raw = sessionStorage.getItem(BOOKING_STORAGE_KEY)
        return raw ? JSON.parse(raw) : null
    } catch {
        return null
    }
}

export const clearBooking = () => {
    try {
        sessionStorage.removeItem(BOOKING_STORAGE_KEY)
    } catch {}
}

// ===== Hasil booking (dipakai halaman success) =====
export const BOOKING_RESULT_STORAGE_KEY = 'tlt_guesty_booking_result'

export interface GuestyBookingResult {
    status: 'paid' | 'reserved' | 'processing' | 'pending_auth'
    reservationId: string
    confirmationCode?: string
    propertyName?: string
    checkIn?: string
    checkOut?: string
    total?: number
    // yang sudah ditagih Guesty saat booking (bisa < total bila deposit)
    amountPaid?: number
    currency?: string
}

export const saveBookingResult = (result: GuestyBookingResult) => {
    try {
        sessionStorage.setItem(
            BOOKING_RESULT_STORAGE_KEY,
            JSON.stringify(result),
        )
    } catch {}
}

export const loadBookingResult = (): GuestyBookingResult | null => {
    try {
        const raw = sessionStorage.getItem(BOOKING_RESULT_STORAGE_KEY)
        return raw ? JSON.parse(raw) : null
    } catch {
        return null
    }
}
