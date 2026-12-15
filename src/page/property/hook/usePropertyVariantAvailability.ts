'use client'
import { useEffect, useState } from 'react'
import { getPropertyVariantDetail } from '@/service/api/propertyVariant.api'
import { PropertyAvailabilitySetting } from '@/component/general/type/availabilityCalendar.type'

// Setting `availability` (min/max malam, advance notice, dst.) milik satu
// variant. List variant tidak membawa field ini, jadi diambil dari detail
// variant by slug dan disimpan per slug.
const usePropertyVariantAvailability = (slug: string = '') => {
    const [store, setStore] = useState<
        Record<string, PropertyAvailabilitySetting | null>
    >({})

    const isLoaded = !slug || slug in store

    useEffect(() => {
        if (!slug || isLoaded) return

        let ignore = false
        getPropertyVariantDetail(slug)
            .then((res: any) => res?.result?.availability || null)
            .catch((err) => {
                console.log(err)
                return null
            })
            .then((availability) => {
                if (!ignore)
                    setStore((prev) => ({ ...prev, [slug]: availability }))
            })

        return () => {
            ignore = true
        }
    }, [slug, isLoaded])

    return {
        availability: slug ? store[slug] || null : null,
        isLoading: !isLoaded,
    }
}

export default usePropertyVariantAvailability
