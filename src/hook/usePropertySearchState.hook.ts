'use client'
import { useMemo, useSyncExternalStore } from 'react'

// ---------------------------------------------------------------------
// "State link" untuk hero search -> /property-result.
// App Router Next.js tidak punya state di Link/router (seperti
// `navigate(path, { state })` di React Router) dan `history.state` dipakai
// internal oleh Next. Jadi filter disimpan di sessionStorage (per tab),
// URL tetap bersih tanpa query, dan tetap ada saat refresh / back.
// ---------------------------------------------------------------------

const STORAGE_KEY = 'tlt-property-search-state'
const EVENT_NAME = 'tlt-property-search-state-change'

export type PropertySearchState = {
    // nilai form hero (format datepicker: 'dd M yyyy')
    fromDate: string
    toDate: string
    guest: string | number
    // Collection di hero = id property tag (array bila multi select)
    tagId: string | number | string[]
    // nilai siap pakai untuk API (YYYY-MM-DD)
    checkIn: string
    checkOut: string
    guests: number
    // berubah setiap klik search -> list di-reset walau filternya sama
    searchedAt: number
}

export const setPropertySearchState = (state: PropertySearchState) => {
    try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
        // sessionStorage tidak tersedia (private mode, dsb.)
    }
    window.dispatchEvent(new Event(EVENT_NAME))
}

const subscribe = (callback: () => void) => {
    window.addEventListener(EVENT_NAME, callback)
    // sinkron antar tab tidak perlu (sessionStorage per tab), tapi aman
    window.addEventListener('storage', callback)
    return () => {
        window.removeEventListener(EVENT_NAME, callback)
        window.removeEventListener('storage', callback)
    }
}

const getSnapshot = () => {
    try {
        return sessionStorage.getItem(STORAGE_KEY)
    } catch {
        return null
    }
}

// undefined = render server / sebelum hydrate
const getServerSnapshot = () => undefined

const usePropertySearchState = () => {
    const raw = useSyncExternalStore<string | null | undefined>(
        subscribe,
        getSnapshot,
        getServerSnapshot,
    )

    const state = useMemo<PropertySearchState | null>(() => {
        if (!raw) return null
        try {
            return JSON.parse(raw) as PropertySearchState
        } catch {
            return null
        }
    }, [raw])

    return { state, isReady: raw !== undefined }
}

export default usePropertySearchState
