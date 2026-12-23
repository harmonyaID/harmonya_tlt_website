import { useEffect, useState } from 'react'
import { getBlogList } from '@/service/api/blog.api'
import { getListExperiences } from '@/service/api/experience.api'

const useExpListHook = ({
    configSearch = {},
    isAutoGet = true,
}: {
    configSearch?: any
    // false -> tidak fetch saat mount (list tidak dipakai)
    isAutoGet?: boolean
}) => {
    const [list, setList] = useState([])

    const [pagination, setPagination] = useState({})

    const [search, setSearch] = useState<any>({
        page: 1,
        limit: 18,
        ...configSearch,
    })

    const [isLoading, setIsLoading] = useState(false)

    const _handleGet = (passSearch = {}) => {
        setIsLoading(true)
        getListExperiences({
            ...search,
            ...passSearch,
        })
            .then((res) => {
                setIsLoading(false)

                setList(res?.result || [])
                setPagination(res?.pagination || {})
            })
            .catch((err) => {
                setIsLoading(false)
                console.log('err: ', err)
            })
    }

    const _handleChangePage = (page: number | string) => {
        setSearch((prev: any) => {
            const newState = { ...prev }

            newState.page = page

            _handleGet(newState)

            return newState
        })
    }

    // gabung filter baru ke search, kembali ke page 1, lalu fetch
    const _handleSearch = (passSearch: any = {}) => {
        const newState = { ...search, ...passSearch, page: 1 }

        setSearch(newState)
        _handleGet(newState)
    }

    useEffect(() => {
        if (isAutoGet) _handleGet(search)
    }, [])

    return {
        list,
        setList,
        isLoading,
        pagination,
        _handleChangePage,
        _handleSearch,
    }
}

export default useExpListHook
