'use client'

import Image from 'next/image'
import { BtnLinkPrimary } from '@/component/general/Button'
import {
    CarouselDefaultWrap,
    CarouselItem,
} from '@/component/general/CarouselDefault'
import RenderHtml from '@/component/general/RenderHtml'
import { imgLandscapeConfig } from '@/config/urlImage.config'
import ValidImage from '@/component/general/ValidImage'
import { OFFER_PATH } from '@/config/pagePath.config'

const SectionHomeBook = ({
    items = [],
    list = [],
}: {
    items?: any[]
    list?: any[]
}) => {
    return (
        <section className="position-relative">
            <CarouselDefaultWrap className="slide">
                {list?.map((vm, index) => {
                    const { seo } = vm

                    return (
                        <CarouselItem
                            key={index}
                            className="position-relative overflow-hidden section-home-carousel-book-banner"
                            isActive={index < 1}>
                            {/*<div className="position-absolute">*/}
                            <ValidImage
                                src={vm?.thumbnail}
                                className="position-absolute banner-image banner-overlay"
                                alt={vm.title || ''}
                                fill
                            />
                            {/*</div>*/}

                            <div className="banner-wp-content-text">
                                <div className="container position-relative z-1">
                                    <div className="row justify-content-center">
                                        <div className="col text-center text-white">
                                            <div className="vstack gap-2">
                                                <p className="fs-20 mb-4 pb-1 font-tt-drugs text-uppercase fw-light">
                                                    {items &&
                                                    items[index] &&
                                                    items[index]?.label
                                                        ? items[index]?.label
                                                        : 'Limited Offers'}
                                                </p>
                                                <p className="fs-48 font-tt-drugs mb-0">
                                                    {vm.title}
                                                </p>
                                                <div className="">
                                                    <RenderHtml
                                                        className="fw-light"
                                                        html={vm.excerpt}
                                                    />
                                                </div>

                                                <div className="mt-4">
                                                    <BtnLinkPrimary
                                                        className="rounded-pill text-uppercase fs-14"
                                                        isIconArrow
                                                        style={{
                                                            padding:
                                                                '1rem 1.5rem',
                                                        }}
                                                        href={
                                                            `${OFFER_PATH}/${vm?.seo?.slug}` ||
                                                            '#'
                                                        }>
                                                        Take me back
                                                    </BtnLinkPrimary>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </CarouselItem>
                    )
                })}
            </CarouselDefaultWrap>
        </section>
    )
}

export default SectionHomeBook
