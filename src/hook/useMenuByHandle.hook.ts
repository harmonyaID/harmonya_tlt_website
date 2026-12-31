'use client'
import { useEffect, useState } from 'react'
import { getMenuByHandle } from '@/service/api/menu.api'

type MenuOptions = {
    cacheKey: string
    cacheDuration: number // ms
}

// 1 request bersama per handle untuk komponen yang mount berdekatan
const inflight: Record<string, Promise<any[]> | undefined> = {}

const readCache = (key: string): any[] | null => {
    try {
        const cached = localStorage.getItem(key)
        if (!cached) return null
        const parsed = JSON.parse(cached)
        if (Date.now() < parsed.expiresAt) return parsed.data
        localStorage.removeItem(key)
    } catch {}
    return null
}

const writeCache = (key: string, data: any[], duration: number) => {
    try {
        localStorage.setItem(
            key,
            JSON.stringify({ data, expiresAt: Date.now() + duration }),
        )
    } catch {}
}

export const fetchMenuByHandle = (
    handle: string,
    { cacheKey, cacheDuration }: MenuOptions,
): Promise<any[]> => {
    const cached = readCache(cacheKey)
    if (cached) return Promise.resolve(cached)

    if (!inflight[handle]) {
        inflight[handle] = getMenuByHandle(handle)
            .then((res: any) => {
                const items = res?.result?.items || []
                // Hanya cache jika ada isi, supaya menu kosong/error dicoba lagi
                if (items.length > 0) writeCache(cacheKey, items, cacheDuration)
                return items
            })
            .finally(() => {
                delete inflight[handle]
            })
    }
    return inflight[handle] as Promise<any[]>
}

const useMenuByHandle = (handle: string, options: MenuOptions) => {
    const [items, setItems] = useState<any[]>([])
    const [isLoaded, setIsLoaded] = useState(false)
    const { cacheKey, cacheDuration } = options

    useEffect(() => {
        let active = true
        fetchMenuByHandle(handle, { cacheKey, cacheDuration })
            .then((data) => {
                if (active) setItems(Array.isArray(data) ? data : [])
            })
            .catch(() => {})
            .finally(() => {
                if (active) setIsLoaded(true)
            })
        return () => {
            active = false
        }
    }, [handle, cacheKey, cacheDuration])

    return { items, isLoaded }
}

export default useMenuByHandle
