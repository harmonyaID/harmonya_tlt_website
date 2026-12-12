'use client'
import { useEffect, useSyncExternalStore } from 'react'
import { getPropertyType } from '@/service/api/property.api'

// ---------------------------------------------------------------------
// Store + cache daftar Type (property type) untuk filter Type di
// list property / property variant.
// (Collection di hero memakai tag -> lihat usePropertyTagList)
// - fetch cuma sekali (request yang sedang jalan dipakai bersama)
// - semua komponen membaca data yang sama, jadi opsi selalu sinkron
// - value dibuat string -> cocok dengan typeId dari sessionStorage /
//   query (string) sehingga select otomatis terisi saat di-redirect
// ---------------------------------------------------------------------

type TypeOption = { value: string; label: string }

const EMPTY: TypeOption[] = []

let cache: TypeOption[] = EMPTY
let inflight: Promise<void> | null = null
const listeners = new Set<() => void>()

const emit = () => listeners.forEach((fn) => fn())

const load = () => {
    if (cache.length || inflight) return

    inflight = getPropertyType('tcUseGetPropertyType')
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

const usePropertyTypeList = () => {
    const typeList = useSyncExternalStore(
        subscribe,
        () => cache,
        () => EMPTY,
    )

    useEffect(() => {
        load()
    }, [])

    return { typeList }
}

export default usePropertyTypeList
