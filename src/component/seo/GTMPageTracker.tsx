'use client'

import { useEffect, useRef, Suspense } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'
import { pushToDataLayer } from '@/helper/gtm.helper'
import { GTM_PAGE_VIEW } from '@/config/gtm.config'

function PageTracker() {
    const pathname = usePathname()
    const searchParams = useSearchParams()
    const previousUrl = useRef<string | null>(null)

    const query = searchParams.toString()

    useEffect(() => {
        const pageUrl = query ? `${pathname}?${query}` : pathname

        // Avoid duplicate initial page view.
        // GA4 configuration tag handles the first page view.
        if (previousUrl.current === null) {
            previousUrl.current = pageUrl
            return
        }

        if (previousUrl.current === pageUrl) return

        previousUrl.current = pageUrl

        pushToDataLayer({
            event: GTM_PAGE_VIEW,
            page_path: pageUrl,
            page_title: document.title,
            page_location: window.location.href,
        })
    }, [pathname, query])

    return null
}

export default function GTMPageTracker() {
    return (
        <Suspense fallback={null}>
            <PageTracker />
        </Suspense>
    )
}
