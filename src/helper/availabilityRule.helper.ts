import moment from 'moment'
import {
    AvailabilityCalendarDay,
    AvailabilityDayStatus,
    PropertyAvailabilitySetting,
} from '@/component/general/type/availabilityCalendar.type'

// ---------------------------------------------------------------------
// Aturan ketersediaan tanggal (setting `availability` dari CMS + status
// per tanggal dari Guesty).
// Dipakai BERSAMA oleh kalender Availability dan date range picker di
// form booking, supaya tanggal yang bisa dipilih di keduanya selalu sama.
// ---------------------------------------------------------------------

const DATE_FORMAT = 'YYYY-MM-DD'

export const toNumber = (value: unknown): number | null => {
    const n = Number(value)
    return value === null || value === undefined || Number.isNaN(n) ? null : n
}

// Field setting dari CMS bisa berupa teks ('hours') ATAU objek
// ({ id: 2, name: 'Hour' }) -> ambil teksnya
const toText = (value: unknown): string => {
    if (value === null || value === undefined) return ''
    if (typeof value === 'object')
        return String((value as any)?.name ?? (value as any)?.value ?? '')
    return String(value)
}

// Normalisasi status dari API (Guesty / CMS) ke status internal.
// ex: 'reserved' / 'Unavailable always' -> booked, 'On request' -> onRequest
export const normalizeStatus = (status?: unknown): AvailabilityDayStatus => {
    const s = toText(status)
        .toLowerCase()
        .replace(/[\s-]+/g, '_')

    // 'unavailable' dicek lebih dulu karena mengandung kata 'available'
    if (/^(booked|reserved|blocked)$/.test(s) || s.includes('unavailable'))
        return 'booked'
    if (/request|inquiry/.test(s)) return 'onRequest'
    return 'available'
}

// checkInRestrictions bisa berupa angka 0-6, nama hari, atau objek { name }
const toWeekdayIndex = (value: unknown): number | null => {
    if (typeof value === 'number')
        return value >= 0 && value <= 6 ? value : null

    const key = toText(value).toLowerCase().slice(0, 3)
    const index = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'].indexOf(key)
    return index === -1 ? null : index
}

export const buildAvailabilityRules = (
    availability?: PropertyAvailabilitySetting | null,
) => {
    const setting: any = availability || {}
    const today = moment().startOf('day')

    // Advance notice => tanggal check-in paling awal
    const noticeValue = toNumber(setting.advanceNoticeValue) || 0
    const noticeUnit = toText(setting.advanceNoticeUnit || 'days').toLowerCase()
    const minCheckIn = moment()
        .add(noticeValue, noticeUnit.startsWith('hour') ? 'hours' : 'days')
        .startOf('day')

    // Booking window => tanggal paling jauh yang bisa dibooking
    const bookingWindow = toNumber(setting.bookingWindow)
    const maxDate = bookingWindow
        ? today.clone().add(bookingWindow, 'days')
        : null

    const restrictedWeekdays: number[] = (setting.checkInRestrictions || [])
        .map(toWeekdayIndex)
        .filter((v: number | null): v is number => v !== null)

    return {
        today,
        minCheckIn: moment.max(today, minCheckIn),
        maxDate,
        minNights: toNumber(setting.minLengthOfStay) || 1,
        maxNights: toNumber(setting.maxLengthOfStay),
        preparationDays: toNumber(setting.preparationTimeValue) || 0,
        defaultStatus: setting.defaultAvailability
            ? normalizeStatus(setting.defaultAvailability)
            : ('available' as AvailabilityDayStatus),
        restrictedWeekdays,
    }
}

export type AvailabilityRules = ReturnType<typeof buildAvailabilityRules>

// Status per tanggal ('YYYY-MM-DD') + preparation time:
// blok N hari sebelum & sesudah tanggal booked
export const buildStatusMap = (
    calendar: AvailabilityCalendarDay[] = [],
    preparationDays = 0,
) => {
    const map = new Map<string, AvailabilityDayStatus>()

    calendar.forEach((day) => {
        if (day?.date)
            map.set(
                moment(day.date).format(DATE_FORMAT),
                normalizeStatus(day.status),
            )
    })

    if (preparationDays > 0) {
        const bookedDates = [...map.entries()]
            .filter(([, status]) => status === 'booked')
            .map(([date]) => date)

        bookedDates.forEach((date) => {
            for (let i = 1; i <= preparationDays; i++) {
                ;[-i, i].forEach((offset) => {
                    const key = moment(date)
                        .add(offset, 'days')
                        .format(DATE_FORMAT)
                    if (map.get(key) !== 'booked') map.set(key, 'booked')
                })
            }
        })
    }

    return map
}

// Set tanggal booked + preparation time (N hari sebelum & sesudahnya),
// untuk date range picker
export const expandBookedDates = (
    bookedDates: Set<string>,
    preparationDays = 0,
) => {
    if (!(preparationDays > 0) || !bookedDates.size) return bookedDates

    const result = new Set(bookedDates)
    bookedDates.forEach((date) => {
        for (let i = 1; i <= preparationDays; i++) {
            ;[-i, i].forEach((offset) =>
                result.add(moment(date).add(offset, 'days').format(DATE_FORMAT)),
            )
        }
    })
    return result
}

// Harga ringkas per malam, mis. 'IDR 1.5M' / '$250'
// (dipakai kalender Availability & date range picker form booking)
export const formatCompactPrice = (
    price?: unknown,
    currency?: string | null,
) => {
    const value = toNumber(price)
    if (value === null || value <= 0) return ''
    try {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: currency || 'USD',
            notation: 'compact',
            maximumFractionDigits: 1,
        }).format(value)
    } catch {
        return String(Math.round(value))
    }
}
