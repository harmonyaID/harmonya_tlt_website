'use client'
import { useCallback, useMemo, useRef, useState } from 'react'
import { getCalendarListingGuestyV2 } from '@/service/api/guesty/guestyv2.api'

// status kalender Guesty yang berarti malam itu tidak bisa dibooking
const BOOKED_STATUS = ['booked', 'reserved', 'unavailable', 'blocked']

const isBookedStatus = (status?: string | null) =>
    BOOKED_STATUS.includes(
        String(status || '')
            .toLowerCase()
            .replace(/[\s-]/g, '_'),
    )

// Tanggal yang sudah dibooking (YYYY-MM-DD) per listing Guesty, untuk
// date range picker di form booking.
// - data disimpan per listingId -> ganti property tidak tercampur, dan
//   response yang telat dari listing lama tidak menimpa listing aktif
// - range bulan yang sama hanya di-fetch sekali per listing
const useGuestyBookedDates = (listingId: string = '') => {
    const [store, setStore] = useState<
        Record<string, Record<string, boolean>>
    >({})
    const fetchedRef = useRef(new Set<string>())

    const fetchBookedDates = useCallback(
        (startDate: string, endDate: string) => {
            if (!listingId) return

            const key = [listingId, startDate, endDate].join('|')
            if (fetchedRef.current.has(key)) return
            fetchedRef.current.add(key)

            getCalendarListingGuestyV2(listingId, { startDate, endDate })
                .then((res: any) => {
                    const days: any[] =
                        res?.data?.data?.days ||
                        res?.data?.days ||
                        res?.days ||
                        (Array.isArray(res?.data) ? res.data : [])

                    setStore((prev) => {
                        const next = { ...(prev[listingId] || {}) }
                        days.forEach((d) => {
                            if (d?.date)
                                next[String(d.date).slice(0, 10)] =
                                    isBookedStatus(d.status)
                        })
                        return { ...prev, [listingId]: next }
                    })
                })
                .catch((err) => {
                    // gagal -> boleh dicoba lagi saat bulan itu dibuka lagi
                    fetchedRef.current.delete(key)
                    console.log(err)
                })
        },
        [listingId],
    )

    const bookedDates = useMemo(
        () =>
            new Set(
                Object.entries(store[listingId] || {})
                    .filter(([, isBooked]) => isBooked)
                    .map(([date]) => date),
            ),
        [store, listingId],
    )

    return { bookedDates, fetchBookedDates }
}

export default useGuestyBookedDates
