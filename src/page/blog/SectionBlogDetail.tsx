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

                    {detail?.excerpt ? (
                        <SectionContent>
                            <RenderHtml
                                className="render-content"
                                html={detail.excerpt}
                            />
                        </SectionContent>
                    ) : null}

                    {detail?.content ? (
                        <>
                            <SectionContent>
                                <RenderHtml
                                    className="render-content"
                                    html={detail?.content || ''}
                                />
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
