'use client'
import BlogBannerDefault from '@/asset/image/default/blog-hero-banner-default.jpg'
import Image from 'next/image'
import BlogThumbnailDefault from '@/asset/image/default/blog-thumbnail-default.jpg'
import { BtnBasic, BtnIcon } from '@/component/general/Button'
import { BadgeRow } from '@/component/general/Badge'
import {
    actionFormatDateStrict,
    formatDateTimeByTlt,
} from '@/helper/actionFormatDate.helper'
import Link from 'next/link'
import { WrapImageHoverOverlay } from '@/component/general/WrapImage'
import RenderHtml from '@/component/general/RenderHtml'
import ValidImage from '@/component/general/ValidImage'

const SectionBlogHero = ({
    content = {},
    blog = {},
}: {
    content?: any | {}
    blog?: any | {}
}) => {
    // console.log('blog: ', blog)

    const url = blog?.link
        ? blog?.link
        : blog?.slug
          ? '/blog/' + blog?.slug
          : '#'

    const { seo = {}, excerpt = '' } = blog

    return (
        <section className="section-blog-hero section-blog-hero-v2">
            <div className="banner-image position-absolute">
                <ValidImage
                    src={content.backgroundImage || BlogBannerDefault}
                    fallbackSrc={BlogBannerDefault}
                    // src={HomeBanner}
                    className="object-fit-cover w-100 h-100 "
                    alt="Home Banner"
                    fill
                />
            </div>

            <div className="container content-blog-first z-1">
                <Link href={url || '#'} className="row g-0">
                    <div className="col-md-6">
                        <WrapImageHoverOverlay className="overflow-hidden position-relative w-100 blog-thumbnail-first">
                            <ValidImage
                                src={blog.thumbnail || BlogThumbnailDefault}
                                fallbackSrc={BlogThumbnailDefault}
                                // src={HomeBanner}
                                className="object-fit-cover w-100 h-100"
                                alt={blog.title || 'Default Blog Banner'}
                                fill
                            />
                        </WrapImageHoverOverlay>
                    </div>
                    <div className="col-md-6">
                        <div className="bg-green-400 text-white py-5 px-5 h-100  w-100 overflow-hidden">
                            <div className="vstack gap-3 h-100 justify-content-center">
                                <p className="font-tt-drugs text-uppercase mb-0 fs-20">
                                    {actionFormatDateStrict(
                                        blog.publishedAt,
                                        'MMMM DD, YYYY',
                                        'DD/MM/YYYY HH:ii',
                                    )}
                                </p>
                                <h1 className="fs-40 font-weight-bold desc-two-line font-tt-drugs text-uppercase">
                                    {blog.title || 'Blog Empty'}
                                </h1>

                                {/*<BtnBasic*/}
                                {/*    className="btn-outline-white rounded-pill"*/}
                                {/*    type="button">*/}
                                {/*    Discover*/}
                                {/*</BtnBasic>*/}

                                <div className="hstack gap-3 flex-wrap">
                                    {blog.categories?.map((cat) => (
                                        <div
                                            key={cat.id}
                                            className="badge fs-14 width-fit-content rounded-pill fw-300 px-3 mb-2"
                                            style={{
                                                border: '1px solid #ffff',
                                                color: '#ffff',
                                                padding: '0.5rem 0.5rem',
                                            }}>
                                            {cat.name}
                                        </div>
                                    ))}
                                </div>

                                {/*<p className="pt-3 mb-0">*/}
                                {/*    On many islands, the beach club is something*/}
                                {/*    you do between other plans. On Nusa*/}
                                {/*    Lembongan, it pretty much is the plan.*/}
                                {/*</p>*/}
                                {blog?.excerpt ? (
                                    <RenderHtml
                                        html={blog?.excerpt}
                                        className="desc-two-line"
                                    />
                                ) : null}
                            </div>
                        </div>
                    </div>
                </Link>
            </div>
        </section>
    )
}

export default SectionBlogHero
