'use client'

// Filter Type (propertyTypeId) dari home -> halaman stay.
// Disimpan di sessionStorage (per tab), bukan query URL, supaya URL tetap
// bersih untuk SEO. Sama seperti state hero (usePropertySearchState).

const STORAGE_KEY = 'tlt-property-stay-filter'

// nilai kosong/null -> hapus filter (tidak ada auto filter)
export const setPropertyStayFilter = (
    propertyTypeId?: string | number | null,
) => {
    try {
        const value =
            propertyTypeId === undefined ||
            propertyTypeId === null ||
            String(propertyTypeId) === ''
                ? ''
                : String(propertyTypeId)

        if (value) sessionStorage.setItem(STORAGE_KEY, value)
        else sessionStorage.removeItem(STORAGE_KEY)
    } catch {
        // sessionStorage tidak tersedia (private mode, dsb.)
    }
}

export const getPropertyStayFilter = (): string => {
    try {
        return sessionStorage.getItem(STORAGE_KEY) || ''
    } catch {
        return ''
    }
}
