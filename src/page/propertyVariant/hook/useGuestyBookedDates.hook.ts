'use client'
import { useCallback, useMemo, useRef, useState } from 'react'
import { getCalendarListingGuestyV2 } from '@/service/api/guesty/guestyv2.api'
import { formatCompactPrice } from '@/helper/availabilityRule.helper'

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
    // harga per malam (label ringkas) per listing -> { 'YYYY-MM-DD': 'A$440.8' }
    const [priceStore, setPriceStore] = useState<
        Record<string, Record<string, string>>
    >({})
    // range bulan yang datanya sudah datang (atau gagal) per listing.
    // Selama range belum ada di sini, tanggalnya belum boleh dipilih.
    const [loadedStore, setLoadedStore] = useState<
        Record<string, [string, string][]>
    >({})
    const fetchedRef = useRef(new Set<string>())

    const fetchBookedDates = useCallback(
        (startDate: string, endDate: string) => {
            if (!listingId) return

            const key = [listingId, startDate, endDate].join('|')
            if (fetchedRef.current.has(key)) return
            fetchedRef.current.add(key)

            const markLoaded = () =>
                setLoadedStore((prev) => ({
                    ...prev,
                    [listingId]: [
                        ...(prev[listingId] || []),
                        [startDate, endDate],
                    ],
                }))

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
                    setPriceStore((prev) => {
                        const next = { ...(prev[listingId] || {}) }
                        days.forEach((d) => {
                            const label = formatCompactPrice(
                                d?.price,
                                d?.currency,
                            )
                            if (d?.date && label)
                                next[String(d.date).slice(0, 10)] = label
                        })
                        return { ...prev, [listingId]: next }
                    })
                })
                .catch((err) => {
                    // gagal -> boleh dicoba lagi saat bulan itu dibuka lagi
                    fetchedRef.current.delete(key)
                    console.log(err)
                })
                // gagal pun dianggap selesai supaya picker tidak terkunci;
                // ketersediaan tetap divalidasi saat Check Availability
                .finally(markLoaded)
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

    const datePrices = useMemo(
        () => priceStore[listingId] || {},
        [priceStore, listingId],
    )

    // true jika data ketersediaan tanggal (YYYY-MM-DD) itu sudah dimuat
    const loadedRanges = loadedStore[listingId]
    const isDateLoaded = useCallback(
        (date: string) =>
            !!loadedRanges?.some(([from, to]) => date >= from && date <= to),
        [loadedRanges],
    )

    return { bookedDates, datePrices, isDateLoaded, fetchBookedDates }
}

export default useGuestyBookedDates
