'use client'
import { usePathname } from 'next/navigation'
import { isEmpty } from 'lodash'
import useExpListHook from '@/page/experience/hook/useExpList.hook'
import useExpBlogsHook from '@/page/experience/hook/useExpBlogs.hook'

// jumlah item sebelum section blog disisipkan
export const FIRST_CHUNK = 9

/**
 * Logic SectionExpList (halaman type / level 1):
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

    const { list, isLoading, pagination, _handleChangePage } = useExpListHook({
        configSearch: {
            typeName: slug,
        },
    })

    const { blogs = [], name: typeName = '' } = detail || {}

    const { list: blogList, isLoading: isLoadingBlog } = useExpBlogsHook(blogs)

    const firstList = (list || []).slice(0, FIRST_CHUNK) // 1 - 9
    const restList = (list || []).slice(FIRST_CHUNK) // 10 - last

    const hasList = !isLoading && !isEmpty(list)
    const hasRest = hasList && !isEmpty(restList)
    const hasBlog = !isEmpty(blogs) && (isLoadingBlog || !isEmpty(blogList))

    return {
        pathname,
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
