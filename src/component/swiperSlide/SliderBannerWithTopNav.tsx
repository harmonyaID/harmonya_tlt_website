'use client'
import { useRef, useEffect } from 'react'
import type { Swiper as SwiperType } from 'swiper'
import SwipeSlideBanner from '@/component/swiperSlide/SwipeSlideBanner'
import { imgReelConfig } from '@/config/urlImage.config'
import { WrapImageHoverOverlay } from '@/component/general/WrapImage'
import IconArrowLeft from '@/component/icon/IconArrowLeft'
import IconArrowRight from '@/component/icon/IconArrowRight'
import ValidImage from '@/component/general/ValidImage'

// slidesPerView default SwipeSlideBanner (layar terkecil)
const BASE_SLIDES_PER_VIEW = 1.15

// Swiper loop butuh slide >= ceil(slidesPerView) + slidesPerGroup (+ tambahan
// loopAdditionalSlides). Kurang dari itu -> "Swiper Loop Warning" & panah
// macet. Hitung kebutuhan terbesar dari semua breakpoint.
const minLoopSlides = (breakpoints: Record<string, any> = {}) => {
    const maxPerView = Math.max(
        BASE_SLIDES_PER_VIEW,
        ...Object.values(breakpoints || {}).map(
            (bp: any) => Number(bp?.slidesPerView) || 1,
        ),
    )
    return Math.ceil(maxPerView) + 1
}

// loop diatur komponen ini, bukan per breakpoint (loopAdditionalSlides: 100
// dari pemanggil lama membuat Swiper meminta 100 slide tambahan)
const stripLoopParams = (breakpoints: Record<string, any> = {}) =>
    Object.fromEntries(
        Object.entries(breakpoints || {}).map(([key, bp]: [string, any]) => {
            const rest = { ...(bp || {}) }
            delete rest.loop
            delete rest.loopAdditionalSlides
            return [key, rest]
        }),
    )

const SliderBannerWithTopNav = ({
    list = [],
    content,
    breakpoints = {
        576: { slidesPerView: 2, spaceBetween: 20 },
        992: { slidesPerView: 3, spaceBetween: 24 },
        1200: { slidesPerView: 2.5, spaceBetween: 24 },
    },
}: {
    list?: any[]
    content?: (vm) => React.ReactNode
    breakpoints?: any
}) => {
    const swiperRef = useRef<SwiperType | null>(null)

    const items = list || []
    // cukup slide -> loop; kurang -> rewind (mentok ujung lompat ke awal)
    const isLoop = items.length >= minLoopSlides(breakpoints)

    // isi berubah -> hitung ulang posisi slide
    useEffect(() => {
        const swiper = swiperRef.current
        if (swiper && !swiper.destroyed) swiper.update()
    }, [list])

    const renderContent = (vm: any) => {
        return content ? (
            content(vm)
        ) : (
            <WrapImageHoverOverlay className="banner">
                <ValidImage
                    src={imgReelConfig(vm.photo || '')}
                    alt={vm?.nickname || 'Experience'}
                    fill
                    className="object-fit-cover"
                    priority
                />
            </WrapImageHoverOverlay>
        )
    }

    return (
        <div className="w-100 pb-5">
            <div className="w-100 hstack justify-content-end pt-3 pb-4">
                <div className="hstack gap-4">
                    <div
                        role="button"
                        onClick={() => swiperRef.current?.slidePrev()}
                        className="box-40 border-gray-200 border rounded-circle d-flex justify-content-center align-items-center text-grey-200">
                        <IconArrowLeft />
                    </div>

                    <div
                        role="button"
                        onClick={() => swiperRef.current?.slideNext()}
                        className="box-40 border-gray-200 border rounded-circle d-flex justify-content-center align-items-center text-grey-200">
                        <IconArrowRight />
                    </div>
                </div>
            </div>

            <SwipeSlideBanner
                // mode loop/rewind berganti -> buat ulang Swiper
                key={isLoop ? 'loop' : 'rewind'}
                items={items}
                isNavigation={false}
                swiperConfig={isLoop ? { loop: true } : { rewind: true }}
                passUseRef={swiperRef}
                breakpoints={stripLoopParams(breakpoints)}
                contentElement={(dataElement: any) => {
                    // const dataTags = dataElement.tags || tags || []

                    return (
                        <>
                            <div className="w-100 property-card-slider wp-hover-image">
                                {renderContent(dataElement)}
                            </div>
                        </>
                    )
                }}
            />
        </div>
    )
}

export default SliderBannerWithTopNav
