'use client'

import { useEffect, useState } from 'react'
import { getPropertyList } from '@/service/api/property.api'
import { getPropertyStayFilter } from '@/hook/usePropertyStayFilter.hook'

const usePropertyList = () => {
    const [list, setList] = useState([])

    const [pagination, setPagination] = useState({})

    const [search, setSearch] = useState<any>({
        page: 1,
        limit: 30,
        bathroom: '',
        bedroom: '',
        typeId: [] as string[], // Property type (multi, checkbox)
        tagId: [] as string[], // Collection (multi)
        amenitiesId: '',
    })

    const [isLoading, setIsLoading] = useState(true)

    // true bila filter Type datang dari home (auto filter) -> dipakai auto scroll
    const [isPrefilled, setIsPrefilled] = useState(false)

    const _handleParamSearch = (passData: any) => {
        return passData ? [passData] : []
    }

    const _handleGet = (passSearch: any = {}) => {
        setIsLoading(true)
        const { bathroom, bedroom, ...rest } = passSearch
        getPropertyList({
            ...rest,
            ...(bathroom
                ? { bathroomMax: bathroom, bathroomMin: bathroom }
                : {}),
            ...(bedroom ? { bedroomMax: bedroom, bedroomMin: bedroom } : {}),
            propertyTypeIds: Array.isArray(passSearch?.typeId)
                ? passSearch.typeId
                : _handleParamSearch(passSearch?.typeId),
            // Collection = property tag
            tagIds: passSearch?.tagId || [],
            amenitiesCategoryIds: _handleParamSearch(passSearch?.amenitiesId),
        })
            .then((res) => {
                setList(res?.result || [])
                setPagination(res?.pagination || {})
                setIsLoading(false)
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

    const _handleChange = (name: string = '', value: any) => {
        setSearch((prevState) => {
            const newState = { ...prevState }
            newState[name] = value
            newState.page = 1

            _handleGet(newState)

            return { ...newState }
        })
    }

    useEffect(() => {
        // filter Type / Collection (tags) dari home (sessionStorage),
        // tanpa nilai -> tidak difilter
        const { typeId, tagIds } = getPropertyStayFilter()
        const hasFilter = !!typeId || tagIds.length > 0
        const initial = hasFilter
            ? { ...search, typeId: typeId ? [typeId] : [], tagId: tagIds }
            : search

        if (hasFilter) {
            setSearch(initial)
            setIsPrefilled(true)
        }
        _handleGet(initial)
    }, [])

    return {
        list,
        isLoading,
        isPrefilled,
        pagination,
        _handleChangePage,
        search,
        setSearch,
        _handleChange,
    }
}

export default usePropertyList
