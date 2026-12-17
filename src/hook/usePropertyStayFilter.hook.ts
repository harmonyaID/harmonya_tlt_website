'use client'

// Filter dari home -> halaman stay: Type (propertyTypeId) dan Collection
// (tags). Disimpan di sessionStorage (per tab), bukan query URL, supaya URL
// tetap bersih untuk SEO. Sama seperti state hero (usePropertySearchState).

const STORAGE_KEY = 'tlt-property-stay-filter'

export type PropertyStayFilter = {
    typeId: string
    tagIds: string[]
}

const EMPTY: PropertyStayFilter = { typeId: '', tagIds: [] }

const toId = (v: any) =>
    v === undefined || v === null ? '' : String(v?.id ?? v).trim()

// - propertyTypeId : id Type
// - tags           : param `tags` item CMS ([{ id, name }]) atau array id
// keduanya kosong -> hapus filter (tidak ada auto filter)
export const setPropertyStayFilter = (
    propertyTypeId?: string | number | null,
    tags?: any[] | null,
) => {
    try {
        const typeId = toId(propertyTypeId)
        const tagIds = Array.from(
            new Set(
                (Array.isArray(tags) ? tags : []).map(toId).filter(Boolean),
            ),
        )

        if (typeId || tagIds.length)
            sessionStorage.setItem(
                STORAGE_KEY,
                JSON.stringify({ typeId, tagIds }),
            )
        else sessionStorage.removeItem(STORAGE_KEY)
    } catch {
        // sessionStorage tidak tersedia (private mode, dsb.)
    }
}

export const getPropertyStayFilter = (): PropertyStayFilter => {
    try {
        const raw = sessionStorage.getItem(STORAGE_KEY) || ''
        if (!raw) return EMPTY

        // format lama: hanya id Type (string polos)
        if (!raw.startsWith('{')) return { typeId: raw, tagIds: [] }

        const parsed = JSON.parse(raw)
        return {
            typeId: toId(parsed?.typeId),
            tagIds: Array.isArray(parsed?.tagIds)
                ? parsed.tagIds.map(toId).filter(Boolean)
                : [],
        }
    } catch {
        return EMPTY
    }
}
