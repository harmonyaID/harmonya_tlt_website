'use client'
import RenderHtml from '@/component/general/RenderHtml'
import { PropsSectionContent } from '@/type/sectionContent.type'
import SwipeSlideBanner from '@/component/swiperSlide/SwipeSlideBanner'
import { WrapImageHoverOverlay } from '@/component/general/WrapImage'
import { BtnBasic, CodeIconArrow } from '@/component/general/Button'
import Image from 'next/image'
import Link from 'next/link'
import { imgReelConfig } from '@/config/urlImage.config'
import ValidImage from '@/component/general/ValidImage'
import { Navigation, Pagination } from 'swiper/modules'
import 'swiper/css/pagination'
import { setPropertyStayFilter } from '@/hook/usePropertyStayFilter.hook'

const SectionHomeLiveTheIslandLife = ({
    content = {},
}: PropsSectionContent) => {
    return (
        <section className="section-space-small position-relative overflow-hidden bg-neutral-100">
            <div className="container">
                <RenderHtml
                    className="wp-general-content-head-and-desc pb-4"
                    html={content?.content || ''}
                />

                <div className="row justify-content-center">
                    <div className="col-lg-8 d-flex justify-content-center">
                        <ul
                            className="nav nav-underline nav-tabs-primary justify-content-betweenP width-fit-content border-bottom"
                            id="myTab"
                            role="tablist">
                            {content?.tabs?.map((vm: any, index: number) => {
                                return (
                                    <li
                                        key={index}
                                        role="presentation"
                                        className="nav-item">
                                        <button
                                            className={
                                                'nav-link fw-light px-5 fs-24 ' +
                                                (index < 1 ? 'active' : '')
                                            }
                                            id={'home-tab-' + index}
                                            data-bs-toggle="tab"
                                            data-bs-target={
                                                '#data-tab-pane-' + index
                                            }
                                            type="button"
                                            role="tab"
                                            aria-controls={
                                                'data-tab-pane-' + index
                                            }
                                            aria-selected="true">
                                            {vm.tabName}
                                        </button>
                                    </li>
                                )
                            })}
                        </ul>
                    </div>
                </div>

                <div className="tab-content py-5" id="myTabContent">
                    {content?.tabs?.map((vm: any, index: number) => {
                        return (
                            <div
                                key={index}
                                className={
                                    'tab-pane fade ' +
                                    (index < 1 ? 'show active' : '')
                                }
                                id={'data-tab-pane-' + index}
                                role="tabpanel"
                                aria-labelledby="profile-tab">
                                <SwipeSlideBanner
                                    items={vm.items}
                                    // mobile (< 768px): panah diganti dots, card preview 1.5
                                    classNameArrowLeft="d-none d-md-block"
                                    classNameArrowRight="d-none d-md-block"
                                    className="home-island-slider"
                                    breakpoints={{
                                        768: {
                                            slidesPerView: 2,
                                            spaceBetween: 20,
                                        },
                                        992: {
                                            slidesPerView: 3,
                                            spaceBetween: 24,
                                        },
                                        1200: {
                                            slidesPerView: 4,
                                            spaceBetween: 24,
                                        },
                                    }}
                                    swiperConfig={{
                                        loop: true,
                                        slidesPerView: 1.5,
                                        spaceBetween: 16,
                                        modules: [Navigation, Pagination],
                                        pagination: { clickable: true },
                                    }}
                                    contentElement={(dataElement: any) => (
                                        <>
                                            <Link
                                                className="w-100 vstack gap-3 text-grey-200 wp-hover-image"
                                                href={
                                                    dataElement.buttonLink ||
                                                    '#'
                                                }
                                                // simpan filter Type + Collection (param
                                                // `tags` item) untuk halaman stay;
                                                // tanpa nilai -> dikosongkan
                                                onClick={() =>
                                                    setPropertyStayFilter(
                                                        dataElement.propertyTypeId,
                                                        dataElement.tags,
                                                    )
                                                }>
                                                <WrapImageHoverOverlay
                                                    className="section-blog-banner-reel"
                                                    contentOverlay={
                                                        <div className="h-100 w-100 d-flex justify-content-center align-items-center">
                                                            <BtnBasic className="btn-outline-white rounded-pill">
                                                                <div className="hstack align-items-center gap-1">
                                                                    Explore{' '}
                                                                    <CodeIconArrow />
                                                                </div>
                                                            </BtnBasic>
                                                        </div>
                                                    }>
                                                    <ValidImage
                                                        src={dataElement?.image}
                                                        fallbackSrc={imgReelConfig()}
                                                        alt={dataElement.title}
                                                        fill
                                                        className="object-fit-cover"
                                                    />
                                                </WrapImageHoverOverlay>

                                                <div className="">
                                                    <p className="fs-20 wp-font-tt-drugs font-tt-drugs desc-two-line">
                                                        {dataElement.title}
                                                    </p>
                                                    <p className="fs-13 text-grey-100 mb-0">
                                                        {
                                                            dataElement.description
                                                        }
                                                    </p>
                                                </div>
                                            </Link>
                                        </>
                                    )}
                                />
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

export default SectionHomeLiveTheIslandLife
