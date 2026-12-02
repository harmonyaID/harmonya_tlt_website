'use client'
import { useRef, useEffect } from 'react'
import type { Swiper as SwiperType } from 'swiper'
import Image from 'next/image'
import SwipeSlideBanner from '@/component/swiperSlide/SwipeSlideBanner'
import { imgReelConfig } from '@/config/urlImage.config'
import { WrapImageHoverOverlay } from '@/component/general/WrapImage'
import IconArrowLeft from '@/component/icon/IconArrowLeft'
import IconArrowRight from '@/component/icon/IconArrowRight'
import ValidImage from '@/component/general/ValidImage'
import * as vm from 'node:vm'

const SliderBannerWithTopNav = ({
    list = [],
    content,
    breakpoints = {
        576: { slidesPerView: 2, spaceBetween: 20, loop: true },
        992: { slidesPerView: 3, spaceBetween: 24, loop: true },
        1200: {
            slidesPerView: 2.5,
            spaceBetween: 24,
            loopAdditionalSlides: 100,
            loop: true,
        },
    },
}: {
    list?: any[]
    content?: (vm) => React.ReactNode
    breakpoints?: any
}) => {
    const swiperRef = useRef<SwiperType | null>(null)

    useEffect(() => {
        const swiper = swiperRef.current
        if (swiper && !swiper.destroyed) {
            swiper.loopDestroy?.()
            swiper.loopCreate?.()
            swiper.update()
        }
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
                items={list}
                isNavigation={false}
                swiperConfig={{
                    loop: true,
                }}
                passUseRef={swiperRef}
                breakpoints={breakpoints}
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
