'use client'
import { usePathname } from 'next/navigation'
import { ReactNode, useEffect, useRef } from 'react'
import joinClassNameHelper from '@/helper/joinClassName.helper'

const ScrollReset = ({
    children,
    className,
}: {
    children?: ReactNode
    className?: string
}) => {
    const pathname = usePathname()
    const ref = useRef(null)

    useEffect(() => {
        // link anchor (mis. /#neighbourhoods): jangan kembali ke atas,
        // gulung ke section tujuannya
        let hash = ''
        try {
            hash = decodeURIComponent(window.location.hash.slice(1))
        } catch {}

        if (!hash) {
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
            return
        }

        // diulang beberapa kali: tinggi halaman masih berubah saat gambar /
        // konten selesai dimuat. Berhenti begitu pengunjung menggulung sendiri
        let isCancelled = false
        const cancel = () => {
            isCancelled = true
        }
        const scrollToHash = () => {
            if (isCancelled) return
            const target = document.getElementById(hash)
            if (target)
                target.scrollIntoView({ behavior: 'instant', block: 'start' })
            else window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
        }

        scrollToHash()
        const timers = [300, 1000, 2000].map((ms) =>
            setTimeout(scrollToHash, ms),
        )
        window.addEventListener('wheel', cancel, { passive: true })
        window.addEventListener('touchmove', cancel, { passive: true })
        window.addEventListener('keydown', cancel)

        return () => {
            cancel()
            timers.forEach(clearTimeout)
            window.removeEventListener('wheel', cancel)
            window.removeEventListener('touchmove', cancel)
            window.removeEventListener('keydown', cancel)
        }
    }, [pathname])

    return (
        <main ref={ref} className={joinClassNameHelper('h-100', className)}>
            {children}
        </main>
    )
}

export default ScrollReset
