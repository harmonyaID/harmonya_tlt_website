'use client'
import { useCallback, useMemo, useState } from 'react'
import { getCalendarListingGuestyV2 } from '@/service/api/guesty/guestyv2.api'
import { AvailabilityCalendarDay } from '@/component/general/type/availabilityCalendar.type'

const EMPTY: AvailabilityCalendarDay[] = []

// Ambil status per tanggal dari Guesty untuk range bulan yang sedang tampil.
// - hasil di-merge by date supaya navigasi bolak-balik tidak menghapus data lama
// - data disimpan per guestyId: ganti listing (mis. pilih accommodation lain
//   di detail stay) tidak tercampur, dan response yang telat dari listing
//   lama tidak menimpa listing aktif
const usePropertyAvailabilityCalendar = (guestyId: string = '') => {
    const [store, setStore] = useState<
        Record<string, AvailabilityCalendarDay[]>
    >({})
    const [pending, setPending] = useState<Record<string, number>>({})

    const fetchCalendar = useCallback(
        (startDate: string, endDate: string) => {
            if (!guestyId) return

            const addPending = (step: number) =>
                setPending((prev) => ({
                    ...prev,
                    [guestyId]: Math.max(0, (prev[guestyId] || 0) + step),
                }))
            addPending(1)

            getCalendarListingGuestyV2(guestyId, { startDate, endDate })
                .then((res: any) => {
                    const days: any[] =
                        res?.data?.data?.days ||
                        res?.data?.days ||
                        res?.days ||
                        (Array.isArray(res?.data) ? res.data : [])

                    setStore((prev) => {
                        const map = new Map(
                            (prev[guestyId] || []).map((d) => [d.date, d]),
                        )
                        days.forEach((d) => {
                            if (d?.date)
                                map.set(d.date, {
                                    date: d.date,
                                    status: d.status,
                                    price: d.price ?? null,
                                    currency: d.currency ?? null,
                                })
                        })
                        return { ...prev, [guestyId]: [...map.values()] }
                    })
                })
                .catch((err) => console.log(err))
                .finally(() => addPending(-1))
        },
        [guestyId],
    )

    const calendar = useMemo(() => store[guestyId] || EMPTY, [store, guestyId])

    return { calendar, isLoading: (pending[guestyId] || 0) > 0, fetchCalendar }
}

export default usePropertyAvailabilityCalendar
