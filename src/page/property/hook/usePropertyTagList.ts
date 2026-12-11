'use client'
import { useEffect, useSyncExternalStore } from 'react'
import { getPropertyTag } from '@/service/api/property.api'

// ---------------------------------------------------------------------
// Store + cache daftar Collection (property tag, SrvPropertyTag) untuk
// select Collection di hero home / hero property.
// Pola sama dengan usePropertyTypeList (filter Type di list):
// - fetch cuma sekali (request yang sedang jalan dipakai bersama)
// - value dibuat string -> cocok dengan tagId dari sessionStorage
//   sehingga select otomatis terisi di /property-result
// ---------------------------------------------------------------------

type TagOption = { value: string; label: string }

const EMPTY: TagOption[] = []

let cache: TagOption[] = EMPTY
let inflight: Promise<void> | null = null
const listeners = new Set<() => void>()

const emit = () => listeners.forEach((fn) => fn())

const load = () => {
    if (cache.length || inflight) return

    inflight = getPropertyTag('tcUseGetPropertyTag')
        .then((res) => {
            if (res) {
                cache =
                    res?.result?.map((vm: any) => ({
                        value: String(vm.id),
                        label: vm.name,
                    })) || EMPTY
                emit()
            }
        })
        .finally(() => {
            inflight = null
        })
}

const subscribe = (cb: () => void) => {
    listeners.add(cb)
    return () => {
        listeners.delete(cb)
    }
}

const usePropertyTagList = () => {
    const tagList = useSyncExternalStore(
        subscribe,
        () => cache,
        () => EMPTY,
    )

    useEffect(() => {
        load()
    }, [])

    return { tagList }
}

export default usePropertyTagList
