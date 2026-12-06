'use client'

import { useState } from 'react'
import { getPropertyList } from '@/service/api/property.api'
import actionModal from '@/helper/base/actionModal.helper'
import { MDPropertyCompare } from '@/config/modal.config'

export const MIN_PROPERTY_COMPARE = 2
export const MAX_PROPERTY_COMPARE = 3

// Identifier yang dipakai untuk compare: 'propertyIds' (id CRM) atau
// 'guestyIds' (id Guesty). Ganti nilai ini untuk beralih.
export const COMPARE_PARAM: 'propertyIds' | 'guestyIds' = 'propertyIds'

export const getCompareId = (vm: any): string =>
    String((COMPARE_PARAM === 'propertyIds' ? vm?.id : vm?.guestyId) ?? '')

const usePropertyCompare = () => {
    const [isCompareMode, setIsCompareMode] = useState(false)

    // id property (sesuai COMPARE_PARAM) yang dipilih untuk dibandingkan (maks 3)
    const [selectedIds, setSelectedIds] = useState<string[]>([])

    const [compareList, setCompareList] = useState<any[]>([])
    const [isLoadingCompare, setIsLoadingCompare] = useState(false)

    const isMaxSelected = selectedIds.length >= MAX_PROPERTY_COMPARE

    const _toggleCompareMode = () => {
        // keluar dari mode compare -> reset pilihan
        if (isCompareMode) setSelectedIds([])
        setIsCompareMode(!isCompareMode)
    }

    const _isSelected = (guestyId?: string | null) =>
        !!guestyId && selectedIds.includes(guestyId)

    const _toggleSelect = (guestyId?: string | null) => {
        if (!guestyId) return

        setSelectedIds((prev) => {
            if (prev.includes(guestyId)) {
                return prev.filter((id) => id !== guestyId)
            }

            if (prev.length >= MAX_PROPERTY_COMPARE) return prev

            return [...prev, guestyId]
        })
    }

    const _clearSelected = () => setSelectedIds([])

    const _handleCompare = () => {
        if (selectedIds.length < MIN_PROPERTY_COMPARE) return

        setIsLoadingCompare(true)
        setCompareList([])
        actionModal(MDPropertyCompare)

        getPropertyList({
            page: 1,
            limit: MAX_PROPERTY_COMPARE,
            [COMPARE_PARAM]: selectedIds,
        })
            .then((res) => {
                const result: any[] = res?.result || []

                // urutkan sesuai urutan user memilih
                const sorted = selectedIds
                    .map((id) => result.find((v) => getCompareId(v) === id))
                    .filter(Boolean)

                setCompareList(sorted)
                setIsLoadingCompare(false)
            })
            .catch((err) => {
                setIsLoadingCompare(false)
                console.log('err: ', err)
            })
    }

    // hapus property dari hasil compare (tombol X di modal)
    const _removeFromCompare = (guestyId?: string | null) => {
        if (!guestyId) return

        const nextList = compareList.filter((v) => getCompareId(v) !== guestyId)

        setCompareList(nextList)
        setSelectedIds((prev) => prev.filter((id) => id !== guestyId))

        if (!nextList.length) actionModal(MDPropertyCompare, true)
    }

    return {
        isCompareMode,
        selectedIds,
        isMaxSelected,
        compareList,
        isLoadingCompare,
        _toggleCompareMode,
        _isSelected,
        _toggleSelect,
        _clearSelected,
        _handleCompare,
        _removeFromCompare,
    }
}

export default usePropertyCompare
