'use client'
import { usePathname } from 'next/navigation'
import { isEmpty } from 'lodash'
import useExpListHook from '@/page/experience/hook/useExpList.hook'
import useExpBlogsHook from '@/page/experience/hook/useExpBlogs.hook'
import useGeneralDataList from '@/hook/useGeneralDataList.hook'
import { useEffect, useState } from 'react'
import { getListExpArea, getListExpTypes } from '@/service/api/experience.api'

// "Wellness & Recovery" -> "wellness-recovery"
const toSlug = (value: any) =>
    String(value || '')
        .toLowerCase()
        .replace(/&/g, ' ')
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')

// jumlah item sebelum section blog disisipkan
export const FIRST_CHUNK = 9

// slug type yang menampilkan list experience; type lain menampilkan area
export const EXP_TYPE_EAT_SLUG = 'eat'

const getAreaByType = (search: any) =>
    getListExpArea(search, 'tcSrvContentExpAreaByType')

/**
 * Logic SectionExpList (halaman type / level 1):
 * - Eat        : list experience (restaurant)
 * - type lain  : list area milik type itu (layout card sama)
 * list dipecah 1 - 9 & 10 - last, blog "YOU MUST TRY" di tengah.
 */
const useSectionExpListHook = ({
    slug = '',
    detail = {},
}: {
    slug?: string | number
    detail?: any
}) => {
    const pathname = usePathname() || '/'

    const isEat = String(slug).toLowerCase() === EXP_TYPE_EAT_SLUG

    const { blogs = [], name: typeName = '', id: typeId = '' } = detail || {}

    const {
        list: expList,
        isLoading: isLoadingExpList,
        pagination,
        _handleChangePage,
        _handleSearch,
    } = useExpListHook({
        configSearch: { typeName: slug },
        // fetch baru jalan setelah id type didapat (lihat effect di bawah)
        isAutoGet: false,
    })

    // Eat: ambil dulu list type experience -> cari id type sesuai slug ->
    // list experience difilter `experienceTypeIds: [id]`
    const [isLoadingType, setIsLoadingType] = useState(isEat)

    useEffect(() => {
        if (!isEat) return

        let isActive = true

        getListExpTypes({ limit: 50, page: 1 })
            .then((res: any) => {
                if (!isActive) return
                const target = String(slug).toLowerCase()
                const type = (res?.result || []).find(
                    (vm: any) =>
                        String(vm?.slug || '').toLowerCase() === target ||
                        toSlug(vm?.name) === target,
                )
                const expTypeId = type?.id || typeId

                if (expTypeId) _handleSearch({ experienceTypeIds: [expTypeId] })
            })
            .catch((err) => console.log('err: ', err))
            .finally(() => {
                if (isActive) setIsLoadingType(false)
            })

        return () => {
            isActive = false
        }
    }, [isEat, slug])

    const isLoadingExp = isLoadingType || isLoadingExpList

    // API area belum memfilter `typeId` di server -> ambil semua lalu
    // disaring di sini (jumlah area sedikit, tanpa pagination)
    const { list: areaAll, isLoading: isLoadingArea } = useGeneralDataList({
        configSearch: { limit: 100, typeId },
        urlAPI: getAreaByType,
        isAutoGet: !isEat,
    })
    const areaList = (areaAll || []).filter(
        (vm: any) => !!typeId && String(vm?.type?.id) === String(typeId),
    )

    const list: any[] = isEat ? expList : areaList
    const isLoading = isEat ? isLoadingExp : isLoadingArea

    const { list: blogList, isLoading: isLoadingBlog } = useExpBlogsHook(blogs)

    const firstList = (list || []).slice(0, FIRST_CHUNK) // 1 - 9
    const restList = (list || []).slice(FIRST_CHUNK) // 10 - last

    const hasList = !isLoading && !isEmpty(list)
    const hasRest = hasList && !isEmpty(restList)
    const hasBlog = !isEmpty(blogs) && (isLoadingBlog || !isEmpty(blogList))

    return {
        pathname,
        isEat,
        typeName,
        isLoading,
        pagination,
        _handleChangePage,
        firstList,
        restList,
        hasList,
        hasRest,
        blogList,
        isLoadingBlog,
        hasBlog,
    }
}

export default useSectionExpListHook
