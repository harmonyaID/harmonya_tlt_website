'use client'
import SectionGeneral from '@/component/general/SectionGeneral'
import { BtnLinkBasic, IconArrowGray } from '@/component/general/Button'
import KeepUp01 from '@/asset/image/home/home-keep-up-01.jpg'
import KeepUp02 from '@/asset/image/home/home-keep-up-02.jpg'
import KeepUp03 from '@/asset/image/home/home-keep-up-03.jpg'
import { PropsSectionContent } from '@/type/sectionContent.type'
import RenderHtml from '@/component/general/RenderHtml'
import { WrapImageHoverOverlay } from '@/component/general/WrapImage'
import { ReactNode } from 'react'
import Link from 'next/link'
import { imgReelConfig } from '@/config/urlImage.config'
import ValidImage from '@/component/general/ValidImage'
import useGeneralDataList from '@/hook/useGeneralDataList.hook'

const CardImage = ({
    src,
    alt = 'the lembongan',
    message = '',
    link = '#',
    moreInfo = '',
}: {
    src?: any
    alt?: string
    link?: string
    message?: ReactNode
    moreInfo?: ReactNode
}) => {
    return (
        <Link href={link || '#'}>
            <WrapImageHoverOverlay
                className="wp-banner-img"
                contentOverlay={message}>
                <ValidImage
                    src={src}
                    fallbackSrc={imgReelConfig()}
                    className="object-fit-cover w-100 h-100"
                    alt={alt}
                    fill
                />

                {moreInfo}
            </WrapImageHoverOverlay>
        </Link>
    )
}

const UIMoreInfo = ({ name = '' }: { name?: string }) => (
    <div className="position-absolute second-info top-0 end-0 pt-3 pe-3">
        <div className="">
            <div
                className="bg-green-500 rounded-pill px-3 py-1 fs-16 text-uppercase text-white text-truncate"
                style={{ maxWidth: 220 }}>
                {name}
            </div>
        </div>
    </div>
)

const BLOG_LIMIT = 3

// HTML (excerpt / content) -> teks polos singkat untuk deskripsi hover
const toShortText = (html: unknown, max = 160) => {
    const text = String(html || '')
        .replace(/<(style|script)[^>]*>[\s\S]*?<\/\1>/gi, ' ')
        .replace(/<[^>]+>/g, ' ')
        .replace(/&nbsp;/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/\s+/g, ' ')
        .trim()
    return text.length > max ? text.slice(0, max).trimEnd() + '...' : text
}

// 3 blog untuk section: utamakan `blogs` pilihan CMS, kekurangannya diisi
// dari list blog terbaru (tanpa duplikat)
const pickBlogs = (blogs: any, list: any) => {
    const picked: any[] = []
    const seen = new Set<string>()

    ;[blogs, list].forEach((source) => {
        if (!Array.isArray(source)) return
        source.forEach((blog) => {
            const key = String(blog?.id ?? blog?.slug ?? '')
            if (!blog || !key || seen.has(key)) return
            if (picked.length >= BLOG_LIMIT) return
            seen.add(key)
            picked.push(blog)
        })
    })

    return picked
}

const SectionHomeKeepWithUs = ({
    content = {},
    list = [],
}: PropsSectionContent & { list?: any }) => {
    const blogs = pickBlogs(content?.blogs, list)

    return (
        <SectionGeneral className="container section-home-keep-us">
            <div className="hstack flex-wrap justify-content-between gap-3">
                <RenderHtml
                    className="wp-font-tt-drugs text-grey-200"
                    html={content.content || ''}
                />

                <BtnLinkBasic
                    href={content.buttonLink || '#'}
                    className="btn-outline-grey-100 font-tt-drugs rounded-pill text-uppercase hover-icon-white">
                    <div className="hstack align-items-center gap-1">
                        {content.buttonText || 'More Articles'}{' '}
                        <IconArrowGray />
                    </div>
                </BtnLinkBasic>
            </div>

            {blogs.length ? (
                <div className="row pt-5 g-4">
                    {blogs.map((blog: any, index: number) => {
                        // card ke-3 lebar (setengah baris), 2 pertama kecil
                        const isWide = index === 2
                        const category = blog?.categories?.[0]?.name || ''
                        const url = blog?.link
                            ? blog.link
                            : blog?.slug
                              ? '/blog/' + blog.slug
                              : '#'
                        const description = toShortText(
                            blog?.excerpt || blog?.content,
                        )

                        return (
                            <div
                                key={blog?.id ?? index}
                                className={
                                    isWide ? 'col-lg-6' : 'col-lg-3 col-md-6'
                                }>
                                <CardImage
                                    src={blog?.thumbnail || ''}
                                    alt={blog?.title || ''}
                                    link={url}
                                    moreInfo={
                                        category ? (
                                            <UIMoreInfo name={category} />
                                        ) : null
                                    }
                                    message={
                                        <div
                                            className={
                                                'message-bottom text-white ' +
                                                (isWide
                                                    ? 'px-4 px-lg-5 pb-4 pb-lg-5'
                                                    : 'px-4 pb-4')
                                            }>
                                            <p
                                                className={
                                                    'font-tt-drugs text-uppercase text-clamp-3 ' +
                                                    (isWide ? 'fs-24' : 'fs-20')
                                                }>
                                                {blog?.title}
                                            </p>

                                            {description ? (
                                                <p className="fs-16 fw-light mb-0 text-clamp-3">
                                                    {description}
                                                </p>
                                            ) : null}
                                        </div>
                                    }
                                />
                            </div>
                        )
                    })}
                </div>
            ) : null}
        </SectionGeneral>
    )
}

export default SectionHomeKeepWithUs
