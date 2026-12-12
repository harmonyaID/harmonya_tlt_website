'use client'
import { useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { formatDateOnly } from '@/helper/formatDate.helper'
import { PROPERTY_RESULT_PATH } from '@/config/pagePath.config'
import usePropertySearchState, {
    setPropertySearchState,
} from '@/hook/usePropertySearchState.hook'

const usePropertyHeroSearch = () => {
    const router = useRouter()
    const pathname = usePathname()
    const isResultPage = pathname === PROPERTY_RESULT_PATH

    const { state: searchState } = usePropertySearchState()

    const [formSearch, setFormSearch] = useState({
        fromDate: '',
        toDate: '',
        guest: '' as string | number,
        // Collection: 1 id, atau array id bila select-nya multi (hero stay)
        tagId: '' as string | number | string[],
    })

    // searchedAt dari state yang sudah diisikan ke form. Dipakai juga sebagai
    // `key` datepicker -> remount agar vanillajs-datepicker membaca tanggal awal
    const [prefillKey, setPrefillKey] = useState(0)

    // halaman /property-result: isi otomatis form hero dari search terakhir
    // (penyesuaian state saat render, bukan di useEffect)
    if (isResultPage && searchState && searchState.searchedAt !== prefillKey) {
        setPrefillKey(searchState.searchedAt)
        setFormSearch({
            fromDate: searchState.fromDate || '',
            toDate: searchState.toDate || '',
            guest: searchState.guest || '',
            tagId: Array.isArray(searchState.tagId)
                ? searchState.tagId.map(String)
                : searchState.tagId
                  ? String(searchState.tagId)
                  : '',
        })
    }

    const _handleChange = (name: any, value: any) => {
        setFormSearch((prevState) => {
            const newState = { ...prevState }
            newState[name] = value
            return newState
        })
    }

    // klik SEARCH / BOOK STAY -> filter dikirim lewat state, bukan query URL
    const _handleSearch = () => {
        const guests = parseInt(String(formSearch.guest), 10)

        setPropertySearchState({
            ...formSearch,
            checkIn: formatDateOnly(formSearch.fromDate),
            checkOut: formatDateOnly(formSearch.toDate),
            guests: guests > 0 ? guests : 0,
            searchedAt: Date.now(),
        })

        // sudah di /property-result -> list ikut ter-update dari state
        if (!isResultPage) router.push(PROPERTY_RESULT_PATH)
    }

    return {
        formSearch,
        setFormSearch,
        prefillKey,
        _handleChange,
        _handleSearch,
    }
}

export default usePropertyHeroSearch
