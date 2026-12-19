'use client' // error boundary wajib Client Component

import { useEffect } from 'react'
import Image from 'next/image'
import TemplatePageBaseLayout from '@/component/layout/TemplatePageBase.layout'
import { BtnLinkBasic, BtnPrimary } from '@/component/general/Button'
import { HOME_PATH } from '@/config/pagePath.config'
import { imgLandscapeConfig } from '@/config/urlImage.config'
import BGHero from '@/asset/image/default/bg-404-default.jpg'

// Halaman error: tampil saat konten halaman gagal dimuat dari server
// (mis. API CMS lambat / tidak bisa dihubungi). Berbeda dari halaman 404:
// halamannya ada, hanya sedang tidak bisa ditampilkan -> ada tombol coba lagi.
const ErrorPage = ({
    error,
    unstable_retry,
    reset,
}: {
    error: Error & { digest?: string }
    unstable_retry?: () => void
    reset?: () => void
}) => {
    useEffect(() => {
        console.error(error)
    }, [error])

    // ambil ulang data dari server lalu render ulang halaman
    const _handleRetry = () => {
        if (unstable_retry) unstable_retry()
        else if (reset) reset()
        else window.location.reload()
    }

    return (
        <TemplatePageBaseLayout isBgTransparent isSecondFooter={false}>
            <section className="section-hero-min-half-screen bg-green-500 ">
                <div className="general-hero-full-screen">
                    <Image
                        src={imgLandscapeConfig(BGHero)}
                        className="h-100 banner-image"
                        alt="The Lembongan Traveller - Your Guide to Nusa Lembongan"
                        fill
                    />
                </div>

                <div className="top-0 position-absolute w-100 h-100 z-1 text-center">
                    <div className="vstack w-100 h-100 justify-content-center align-items-center">
                        <div className="py-5 px-3">
                            <h1 className="font-tt-drugs text-white">
                                Something went wrong
                            </h1>
                            <p className="fs-16 text-white">
                                We couldn’t load this page right now. Please
                                try again in a moment.
                            </p>

                            <div className="hstack gap-3 justify-content-center flex-wrap pt-4">
                                <BtnPrimary
                                    type="button"
                                    handle={_handleRetry}
                                    className="rounded-pill text-uppercase">
                                    Try again
                                </BtnPrimary>

                                <BtnLinkBasic
                                    href={HOME_PATH}
                                    className="btn-outline-white rounded-pill">
                                    BACK TO HOMEPAGE
                                </BtnLinkBasic>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </TemplatePageBaseLayout>
    )
}

export default ErrorPage
