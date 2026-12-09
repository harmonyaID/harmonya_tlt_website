'use client'
import Link from 'next/link'
import { slugify } from '@/helper/slugify.helper'
import { BtnBasic, CodeIconArrow } from '@/component/general/Button'
import { WrapImageHoverOverlay } from '@/component/general/WrapImage'
import { imgReelConfig } from '@/config/urlImage.config'
import ValidImage from '@/component/general/ValidImage'

const ExpCardItem = ({
    vm = {},
    pathname = '/',
}: {
    vm: any
    pathname: string
}) => {
    const { slug } = vm?.seo || {}
    const { name } = vm?.area || {}

    const href =
        slug && name
            ? pathname + '/' + slugify(name) + '/' + slug
            : slug
              ? pathname + '/' + slug
              : '#'

    return (
        <Link
            className="w-100 vstack gap-3 text-grey-200 wp-hover-image overflow-hidden property-card-slider"
            href={href}>
            <WrapImageHoverOverlay
                className="img-h-332px overflow-hidden"
                contentOverlay={
                    <div className="h-100 w-100 d-flex justify-content-center align-items-center">
                        <BtnBasic className="btn-outline-white rounded-pill">
                            <div className="hstack align-items-center gap-1">
                                Explore <CodeIconArrow />
                            </div>
                        </BtnBasic>
                    </div>
                }>
                <ValidImage
                    src={imgReelConfig(vm?.thumbnail)}
                    alt={vm?.name || 'experience'}
                    fill
                    className="object-fit-cover"
                />
            </WrapImageHoverOverlay>

            <div className="">
                <p className="fs-24 mb-1 font-tt-drugs text-uppercase desc-two-line">
                    {vm?.name || ''}
                </p>
            </div>
            <div className="hstack gap-3 flex-wrap">
                {vm?.tags?.map((tag: any, idx: number) => (
                    <div
                        key={idx}
                        className="badge fs-14 width-fit-content rounded-pill fw-300 px-3 mb-2"
                        style={{
                            background: '#EBF7F6',
                            border: '1px solid #98C9C9',
                            color: '#555555',
                        }}>
                        {tag?.name}
                    </div>
                ))}
            </div>
        </Link>
    )
}

export default ExpCardItem
