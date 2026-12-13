'use client'
import { useEffect, useState } from 'react'

const useGeneralDataList = ({
    configSearch = {},
    urlAPI = () => {},
    isAutoGet = true,
}: {
    configSearch?: any
    urlAPI?: (pass: any) => any
    isAutoGet?: boolean
}) => {
    const [list, setList] = useState([])

    const [pagination, setPagination] = useState({})

    const [search, setSearch] = useState<any>({
        page: 1,
        limit: 12,
        ...configSearch,
    })

    const [isLoading, setIsLoading] = useState(false)

    const _handleGet = (passSearch = {}) => {
        setIsLoading(true)
        urlAPI({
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
                // console.log('err: ', err)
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
        setSearch((prevState) => ({
            ...prevState,
            [name]: value,
        }))
    }

    useEffect(() => {
        if (isAutoGet) {
            _handleGet(search)
        }
    }, [search])

    return {
        list,
        search,
        setList,
        isLoading,
        pagination,
        _handleGet,
        _handleChangePage,
        _handleChange,
    }
}

export default useGeneralDataList
