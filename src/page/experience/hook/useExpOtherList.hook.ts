'use client'
import { useEffect, useState } from 'react'
import { getListExperiences } from '@/service/api/experience.api'

/**
 * List "Other" di halaman detail experience (level 3):
 * - experience lain dari AREA yang sama (tanpa experience yang sedang dibuka)
 * - kalau jumlahnya kurang dari `total`, dilengkapi experience lain dari
 *   TYPE yang sama supaya tetap tampil `total` card
 * Catatan API: filter yang dipakai `experienceAreaIds` / `experienceTypeIds`
 * (`areaId` / `typeId` diabaikan server).
 */
const useExpOtherListHook = ({
    currentId = '',
    areaId = '',
    typeId = '',
    total = 3,
}: {
    currentId?: string | number
    areaId?: string | number
    typeId?: string | number
    total?: number
}) => {
    const [list, setList] = useState<any[]>([])
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        let ignore = false

        const fetchList = (search: object, tc: string) =>
            getListExperiences({ page: 1, ...search }, tc).then(
                (res: any) => (res?.result || []) as any[],
            )

        const load = async () => {
            const picked: any[] = []
            const add = (items: any[]) =>
                items.forEach((vm) => {
                    if (picked.length >= total) return
                    if (String(vm?.id) === String(currentId)) return
                    if (picked.some((p) => p?.id === vm?.id)) return
                    picked.push(vm)
                })

            // +1: jaga-jaga experience yang sedang dibuka ikut terambil
            if (areaId)
                add(
                    await fetchList(
                        {
                            limit: total + 1,
                            experienceAreaIds: [areaId],
                            ...(typeId ? { experienceTypeIds: [typeId] } : {}),
                        },
                        'tcExpOtherByArea',
                    ),
                )

            if (picked.length < total && typeId)
                add(
                    await fetchList(
                        {
                            limit: total * 2 + 1,
                            experienceTypeIds: [typeId],
                        },
                        'tcExpOtherByType',
                    ),
                )

            return picked
        }

        load()
            .then((result) => {
                if (!ignore) setList(result)
            })
            .catch((err) => console.log('err: ', err))
            .finally(() => {
                if (!ignore) setIsLoading(false)
            })

        return () => {
            ignore = true
        }
    }, [currentId, areaId, typeId, total])

    return { list, isLoading }
}

export default useExpOtherListHook
