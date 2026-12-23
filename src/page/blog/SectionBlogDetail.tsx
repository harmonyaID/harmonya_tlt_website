'use client'
import { IMAGE_EMPTY } from '@/config/asset.config'
import Image from 'next/image'
import RenderHtml from '@/component/general/RenderHtml'
import { H1 } from '@/component/text/Heading'
import {
    actionFormatDateStrict,
    formatDateTimeByTlt,
} from '@/helper/actionFormatDate.helper'
import { BadgeRow } from '@/component/general/Badge'
import { ReactNode } from 'react'
import joinClassNameHelper from '@/helper/joinClassName.helper'
import BlogListSideRight from '@/page/blog/BlogListSideRight'
import { isEmpty } from 'lodash'
import Breadcrumb from '@/component/general/Breadcrumb'
import ShareBlog from '@/component/general/ShareBlog'
import { useState, useEffect } from 'react'
import ValidImage from '@/component/general/ValidImage'
import Link from 'next/link'
import { trackVisitor } from '@/service/api/contentPage.api'
import SliderBannerWithTopNav from '@/component/swiperSlide/SliderBannerWithTopNav'
import { slugify } from '@/helper/slugify.helper'
import { WrapImageHoverOverlay } from '@/component/general/WrapImage'
import { BtnBasic, CodeIconArrow } from '@/component/general/Button'
import { imgReelConfig } from '@/config/urlImage.config'
import PropertyAmities from '@/page/property/component/PropertyAmities'
import IconPropertyBad from '@/component/icon/IconPropertyBad'
import IconPropertyGuest from '@/component/icon/IconPropertyGuest'
import IconPropertyEat from '@/component/icon/IconPropertyEat'
import IconPropertyPool from '@/component/icon/IconPropertyPool'
import {
    IconPropertyBestPrice,
    IconPropertyNewResort,
} from '@/component/general/IconSvg'
import { currencyHelper } from '@/helper/currency.helper'

const SectionContent = ({
    children,
    className = '',
}: {
    children?: ReactNode
    className?: string
}) => {
    return (
        <div
            className={joinClassNameHelper(
                'pb-5 mb-5 text-grey-400 border-bottom border-neutral-100',
                className,
            )}>
            {children}
        </div>
    )
}

const SectionBlogDetail = ({ detail = {} }: { detail?: any }) => {
    const [url, setUrl] = useState('')

    useEffect(() => {
        setUrl(window.location.href)

        trackVisitor('blog', detail?.id)
    }, [detail?.title])

    return (
        <section className="container py-3 py-md-5 position-relative overflow-hidden">
            <div className="section-blog-detail-banner-main overflow-hidden">
                <ValidImage
                    src={detail?.thumbnail || IMAGE_EMPTY}
                    alt={detail?.title || 'blog the lembongan travel'}
                    className="object-fit-cover"
                    fill
                />
            </div>

            <div className="pt-4">
                <Breadcrumb />
            </div>

            <div className="row pt-5 gx-0 gy-4 section-space-small justify-content-between">
                <div className="col-md-8 wp-content-blog">
                    {!isEmpty(detail) ? (
                        <>
                            <SectionContent>
                                {detail?.publishedAt ? (
                                    <p className="fs-16 mb-4 font-tt-drugs text-uppercase">
                                        {actionFormatDateStrict(
                                            detail.publishedAt,
                                            'MMMM DD, YYYY',
                                            'DD/MM/YYYY HH:ii',
                                        )}
                                    </p>
                                ) : null}
                                <H1 className="fs-48 pb-3">{detail.title}</H1>

                                <div className="hstack gap-3 flex-wrap">
                                    {detail?.categories?.map((cat) => (
                                        <div
                                            key={cat.id}
                                            className="badge fs-14 width-fit-content rounded-pill fw-300 px-3 mb-2"
                                            style={{
                                                background: '#EBF7F6',
                                                border: '1px solid #98C9C9',
                                                color: '#555555',
                                            }}>
                                            {cat.name}
                                        </div>
                                    ))}
                                </div>
                            </SectionContent>
                        </>
                    ) : null}

                    {/*{detail?.excerpt ? (*/}
                    {/*    <SectionContent>*/}
                    {/*        <RenderHtml*/}
                    {/*            className="render-content"*/}
                    {/*            html={detail.excerpt}*/}
                    {/*        />*/}
                    {/*    </SectionContent>*/}
                    {/*) : null}*/}

                    {detail?.content ? (
                        <>
                            <SectionContent>
                                <RenderHtml
                                    className="render-content"
                                    html={detail?.content || ''}
                                />

                                {detail.properties?.length ? (
                                    <div className="vstack gap-3">
                                        <h1 className="fs-32 font-tt-drugs">
                                            Where to Stay{' '}
                                        </h1>
                                        <p className="m-0">
                                            Whether you’re travelling solo, as a
                                            couple, or with a group,we have
                                            stays to match your pace. Wherever
                                            you stay, everything you need is
                                            within easy reach.
                                        </p>

                                        <div className="row g-4 p-5">
                                            {detail?.properties?.map((vm) => {
                                                const { slug } = vm.seo || {}
                                                const listDetail = slug
                                                    ? '/stay/' + slugify(slug)
                                                    : '#'

                                                const fineAmenities = (
                                                    passName: string,
                                                ) => {
                                                    return vm?.fineAmenities
                                                        ? vm.fineAmenities.some(
                                                              (v) =>
                                                                  v.name ===
                                                                  passName,
                                                          )
                                                        : false
                                                }

                                                return (
                                                    <div
                                                        key={vm.id}
                                                        className="col-md-4">
                                                        <Link
                                                            className="w-100 vstack gap-3 text-grey-200 position-relative wp-hover-image overflow-hidden property-card-slider"
                                                            href={
                                                                listDetail ||
                                                                '#'
                                                            }>
                                                            <div
                                                                style={{
                                                                    width: 'auto',
                                                                    height: '177px',
                                                                }}
                                                                className="overflow-hidden position-relative">
                                                                <WrapImageHoverOverlay
                                                                    className="h-100"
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
                                                                        src={imgReelConfig(
                                                                            vm.coverPhoto ||
                                                                                '',
                                                                        )}
                                                                        alt={
                                                                            vm?.nickname ||
                                                                            'Experience'
                                                                        }
                                                                        fill
                                                                        className="object-fit-cover"
                                                                    />
                                                                </WrapImageHoverOverlay>
                                                            </div>
                                                            <div>
                                                                <p className="color-555 m-0 font-tt-drugs fs-24 text-uppercase mt-2 text-truncate">
                                                                    {
                                                                        vm?.nickname
                                                                    }
                                                                </p>
                                                            </div>
                                                            <div className="hstack gap-3 flex-wrap mb-1 text-grey-200">
                                                                <PropertyAmities
                                                                    icon={
                                                                        <IconPropertyBad />
                                                                    }
                                                                    value={
                                                                        // vm?.rooms
                                                                        //     ? countTotalBeds(
                                                                        //           vm.rooms,
                                                                        //       )
                                                                        //     : '0'
                                                                        vm?.bedrooms ||
                                                                        '0'
                                                                    }
                                                                />
                                                                <PropertyAmities
                                                                    icon={
                                                                        <IconPropertyGuest />
                                                                    }
                                                                    value={
                                                                        vm.occupancy ||
                                                                        '0'
                                                                    }
                                                                />
                                                                {fineAmenities(
                                                                    'Dine In',
                                                                ) ? (
                                                                    <PropertyAmities
                                                                        icon={
                                                                            <IconPropertyEat />
                                                                        }
                                                                        value="Dine In"
                                                                    />
                                                                ) : null}
                                                                {fineAmenities(
                                                                    'Pool',
                                                                ) ? (
                                                                    <PropertyAmities
                                                                        icon={
                                                                            <IconPropertyPool />
                                                                        }
                                                                        value="Pool"
                                                                    />
                                                                ) : null}
                                                            </div>
                                                            <div>
                                                                <p className="m-0 fs-14 color-555">
                                                                    Starting
                                                                    From
                                                                </p>
                                                                <p className="m-0 fs-20 font-tt-drugs">
                                                                    {currencyHelper(
                                                                        vm
                                                                            ?.price
                                                                            ?.weekdayBasePrice,
                                                                        {
                                                                            currency:
                                                                                vm.currency,
                                                                        },
                                                                    )}
                                                                </p>
                                                            </div>

                                                            {/*Label*/}
                                                            <div className="position-absolute top-0 end-0 pe-3">
                                                                <div className="hstack gap-3">
                                                                    {vm.isPopular ? (
                                                                        <IconPropertyBestPrice />
                                                                    ) : null}
                                                                    {vm.isNewVilla ? (
                                                                        <IconPropertyNewResort />
                                                                    ) : null}
                                                                </div>
                                                            </div>
                                                        </Link>
                                                    </div>
                                                )
                                            })}
                                        </div>
                                    </div>
                                ) : null}
                            </SectionContent>

                            <div className="row gx-3 gy-4 pt-5 align-items-center justify-content-between text-grey-500">
                                <div className="col-md-6">
                                    <p className="fs-32 font-tt-drugs mb-0">
                                        LIKE THIS ARTICLE ?
                                    </p>
                                </div>
                                <div className="col-md-6">
                                    {/*<div className="hstack flex-wrap gap-2">*/}
                                    {/*    <p className="mb-0 fs-20 font-tt-drugs mb-0">*/}
                                    {/*        Share:*/}
                                    {/*    </p>*/}
                                    {/*</div>*/}

                                    <ShareBlog
                                        url={url}
                                        className="justify-content-end"
                                    />
                                </div>
                            </div>
                        </>
                    ) : null}
                </div>

                <div className="col-md-3">
                    <BlogListSideRight />

                    {detail?.affiliates?.length && (
                        <div
                            className="vstack gap-4"
                            style={{
                                marginTop: '10rem',
                            }}>
                            {detail?.affiliates?.map((vm) => (
                                <Link
                                    href={vm.bannerUrl}
                                    key={vm.id}
                                    target="_blank">
                                    <ValidImage
                                        src={vm.bannerImage}
                                        alt={vm.title}
                                        width={382}
                                        height={319}
                                        className="w-100 h-100 object-fit-cover"
                                    />
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </section>
    )
}

export default SectionBlogDetail
