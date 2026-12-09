'use client'
import { useEffect, useState } from 'react'
import { isEmpty } from 'lodash'
import { getBlogDetail } from '@/service/api/blog.api'

/**
 * Response experience-type / area hanya memberi blogs: [{ id, title }].
 * Hook ini mengambil detail tiap blog (GET /blogs/{id}) secara paralel.
 */
const useExpBlogsHook = (blogs: { id?: number | string }[] = []) => {
    // key = daftar id yang hasilnya sudah tersimpan di list
    const [result, setResult] = useState<{ key: string; list: any[] }>({
        key: '',
        list: [],
    })

    const ids = (blogs || [])
        .map((vm) => vm?.id)
        .filter((id) => id !== undefined && id !== null && id !== '')
    const idsKey = ids.join(',')

    useEffect(() => {
        if (!idsKey) return

        let isActive = true

        Promise.all(
            idsKey.split(',').map((id) =>
                getBlogDetail(id, 'tcExpBlogDetail' + id)
                    .then((res) => res?.result || null)
                    .catch(() => null),
            ),
        ).then((results) => {
            if (!isActive) return
            // buang blog yang gagal di-fetch / tidak aktif
            setResult({
                key: idsKey,
                list: results.filter(
                    (vm) => !isEmpty(vm) && vm?.isActive !== false,
                ),
            })
        })

        return () => {
            isActive = false
        }
    }, [idsKey])

    const isReady = !!idsKey && result.key === idsKey

    return {
        list: isReady ? result.list : [],
        isLoading: !!idsKey && !isReady,
    }
}

export default useExpBlogsHook
