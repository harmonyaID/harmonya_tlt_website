'use client'

import { ReactNode, useEffect } from 'react'

import { ProgressProvider } from '@bprogress/next/app'
import ScrollReset from '@/component/general/ScrollReset'
import GlobalSearchData from '@/feature/GlobalSearchData'
import GTMPageTracker from '@/component/seo/GTMPageTracker'

export default function RootClientProvider({
    children,
}: {
    children: ReactNode
}) {
    useEffect(() => {
        import('bootstrap/dist/js/bootstrap.bundle.min')
    }, [])

    return (
        <ProgressProvider
            height="4px"
            color="#138F8F"
            options={{ showSpinner: false }}
            shallowRouting>
            {children}

            <GTMPageTracker />

            <ScrollReset>
                <GlobalSearchData />
            </ScrollReset>
        </ProgressProvider>
    )
}
