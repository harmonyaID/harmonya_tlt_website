'use client'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { isEmpty } from 'lodash'
import useExpBlogsHook from '@/page/experience/hook/useExpBlogs.hook'
import { getDetailExpTypes } from '@/service/api/experience.api'

export const MAX_BLOG_BY_TYPE = 4

/**
 * Blog milik experience type (by typeId), maksimal 4.
 * GET /experience-types/{id} → blogs [{ id, title }] → detail tiap blog.
 */
const useExpBlogByTypeHook = ({
    typeId = '',
    limit = MAX_BLOG_BY_TYPE,
}: {
    typeId?: string | number
    limit?: number
}) => {
    const pathname = usePathname() || '/'

    // key = typeId yang detail-nya sudah tersimpan
    const [typeResult, setTypeResult] = useState<{ key: string; detail: any }>({
        key: '',
        detail: {},
    })

    const typeKey = typeId ? String(typeId) : ''

    useEffect(() => {
        if (!typeKey) return

        let isActive = true

        getDetailExpTypes(typeKey, 'tcExpBlogByTypeDetail')
            .then((res) => res?.result || {})
            .catch(() => ({}))
            .then((detail) => {
                if (isActive) setTypeResult({ key: typeKey, detail })
            })

        return () => {
            isActive = false
        }
    }, [typeKey])

    const isTypeReady = !!typeKey && typeResult.key === typeKey
    const isLoadingType = !!typeKey && !isTypeReady
    const typeDetail = isTypeReady ? typeResult.detail : {}

    const { name: typeName = '', blogs = [], seo = {} } = typeDetail || {}

    const { list: blogList, isLoading: isLoadingBlog } = useExpBlogsHook(
        (blogs || []).slice(0, limit),
    )

    const isLoading = isLoadingType || isLoadingBlog

    // tidak ada typeId / type tidak punya blog / semua blog gagal di-fetch
    const isShow = !!typeId && (isLoading || !isEmpty(blogList))

    // "See More" → halaman type, mis. /experiences/eat/nusa-ceningan → /experiences/eat
    const segments = pathname.split('/').filter(Boolean)
    const typeIndex = seo?.slug ? segments.indexOf(seo.slug) : -1
    const seeMoreHref =
        typeIndex >= 0
            ? '/' + segments.slice(0, typeIndex + 1).join('/')
            : '/blog'

    return {
        typeName,
        blogList: blogList.slice(0, limit),
        isLoading,
        isShow,
        seeMoreHref,
    }
}

export default useExpBlogByTypeHook
