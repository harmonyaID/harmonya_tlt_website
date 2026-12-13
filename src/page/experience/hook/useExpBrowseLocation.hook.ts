'use client'
import { usePathname } from 'next/navigation'
import { isEmpty } from 'lodash'
import useExpAreaListHook from '@/page/experience/hook/useExpAreaList.hook'
import { slugify } from '@/helper/slugify.helper'

// jumlah maksimal area yang ditampilkan
const MAX_LOCATIONS = 3

/**
 * Area lain dengan type yang sama (maksimal 3), TANPA area yang sedang dibuka.
 * Dipakai di halaman area (level 2): /{page}/{type}/{area}
 */
const useExpBrowseLocationHook = ({
    typeId = '',
    areaId = '',
}: {
    typeId?: string | number
    areaId?: string | number
}) => {
    const pathname = usePathname() || '/'

    const { list, isLoading } = useExpAreaListHook({
        configSearch: {
            typeId,
            // ambil semua area milik type ini (default hook = 12)
            limit: 100,
        },
    })

    const locations = (list || [])
        .filter(
            (vm: any) =>
                String(vm?.id) !== String(areaId) &&
                (!typeId || String(vm?.type?.id) === String(typeId)),
        )
        .slice(0, MAX_LOCATIONS)

    // ganti segmen terakhir (area aktif) dengan slug area tujuan
    const basePath = pathname.split('/').filter(Boolean).slice(0, -1).join('/')

    const getHref = (vm: any) => {
        const { slug } = vm?.seo || {}
        return slug ? '/' + basePath + '/' + slugify(slug) : '#'
    }

    const isShow = !!typeId && (isLoading || !isEmpty(locations))

    return {
        locations,
        isLoading,
        isShow,
        getHref,
    }
}

export default useExpBrowseLocationHook
