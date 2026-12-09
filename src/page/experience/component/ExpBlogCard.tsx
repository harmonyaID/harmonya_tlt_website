'use client'
import Link from 'next/link'
import { WrapImageHoverOverlay } from '@/component/general/WrapImage'
import { BtnBasic, CodeIconArrow } from '@/component/general/Button'
import ValidImage from '@/component/general/ValidImage'
import RenderHtml from '@/component/general/RenderHtml'
import { IMAGE_EMPTY } from '@/config/asset.config'
import { actionFormatDateStrict } from '@/helper/actionFormatDate.helper'
import joinClassNameHelper from '@/helper/joinClassName.helper'

/**
 * variant:
 * - large : section "YOU MUST TRY" (bg primary, 2 kolom, ada tanggal)
 * - small : section "{TYPE} GUIDE" (bg terang, 4 kolom, tanpa tanggal)
 */
const ExpBlogCard = ({
    vm = {},
    badge = '',
    variant = 'large',
}: {
    vm: any
    badge?: string
    variant?: 'large' | 'small'
}) => {
    const isSmall = variant === 'small'

    const url = vm?.link ? vm.link : vm?.slug ? '/blog/' + vm.slug : '#'
    const desc = vm?.excerpt || vm?.seo?.description || ''

    return (
        <Link
            className={joinClassNameHelper(
                'w-100 vstack gap-3 wp-hover-image',
                isSmall ? 'text-grey-200' : 'text-white',
            )}
            href={url}>
            <WrapImageHoverOverlay
                className={joinClassNameHelper(
                    'overflow-hidden',
                    isSmall ? 'ratio-blog-portrait' : 'img-h-392px',
                )}
                contentOverlay={
                    <div className="h-100 w-100 d-flex justify-content-center align-items-center">
                        <BtnBasic className="btn-outline-white rounded-pill">
                            <div className="hstack align-items-center gap-1">
                                Read More <CodeIconArrow />
                            </div>
                        </BtnBasic>
                    </div>
                }>
                <ValidImage
                    src={vm?.thumbnail || IMAGE_EMPTY}
                    alt={vm?.title || 'blog'}
                    fill
                    className="object-fit-cover"
                />

                {badge ? (
                    <span
                        className={joinClassNameHelper(
                            'position-absolute top-0 end-0 badge rounded-pill fw-300 text-uppercase text-white px-3 py-2',
                            isSmall ? 'm-2 fs-14' : 'm-3 fs-16',
                        )}
                        style={{ background: '#0B6763', zIndex: 1 }}>
                        {badge}
                    </span>
                ) : null}
            </WrapImageHoverOverlay>

            <div
                className={joinClassNameHelper(
                    'vstack gap-2',
                    !isSmall && 'pt-2',
                )}>
                {!isSmall && vm?.publishedAt ? (
                    <p className="fs-14 mb-0">
                        {actionFormatDateStrict(
                            vm.publishedAt,
                            'MMMM DD, YYYY',
                            'DD/MM/YYYY HH:mm',
                        )}
                    </p>
                ) : null}

                <p
                    className={joinClassNameHelper(
                        'font-tt-drugs text-uppercase desc-two-line lh-sm',
                        isSmall ? 'fs-20 mb-0' : 'fs-32 mb-2',
                    )}>
                    {vm?.title || ''}
                </p>

                {desc ? (
                    <RenderHtml
                        className={joinClassNameHelper(
                            'fw-300',
                            isSmall
                                ? 'fs-14 text-grey-400 desc-two-line'
                                : 'fs-14 desc-four-line',
                        )}
                        html={desc}
                    />
                ) : null}
            </div>
        </Link>
    )
}

export default ExpBlogCard
