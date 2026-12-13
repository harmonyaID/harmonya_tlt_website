'use client'
import Link from 'next/link'
import { slugify } from '@/helper/slugify.helper'
import { BtnBasic, CodeIconArrow } from '@/component/general/Button'
import { WrapImageHoverOverlay } from '@/component/general/WrapImage'
import { imgReelConfig } from '@/config/urlImage.config'
import ValidImage from '@/component/general/ValidImage'
import ExpTagList from '@/page/experience/component/ExpTagList'

// Card area experience dengan layout yang sama seperti ExpCardItem
// (dipakai di halaman type selain Eat).
// Area tanpa slug belum punya halaman -> card bukan link (tanpa <a href="#">).
const ExpAreaCardItem = ({
    vm = {},
    pathname = '/',
}: {
    vm: any
    pathname: string
}) => {
    const { slug } = vm?.seo || {}
    const className =
        'w-100 vstack gap-3 text-grey-200 overflow-hidden property-card-slider'

    const content = (
        <>
            <WrapImageHoverOverlay
                className="img-h-332px overflow-hidden"
                contentOverlay={
                    slug ? (
                        <div className="h-100 w-100 d-flex justify-content-center align-items-center">
                            <BtnBasic className="btn-outline-white rounded-pill">
                                <div className="hstack align-items-center gap-1">
                                    Explore <CodeIconArrow />
                                </div>
                            </BtnBasic>
                        </div>
                    ) : null
                }>
                <ValidImage
                    src={imgReelConfig(vm?.featuredImage)}
                    alt={vm?.name || 'area'}
                    fill
                    className="object-fit-cover"
                />
            </WrapImageHoverOverlay>

            <div className="">
                <p className="fs-24 mb-1 font-tt-drugs text-uppercase desc-two-line">
                    {vm?.name || ''}
                </p>
            </div>
            <ExpTagList tags={vm?.tags} />
        </>
    )

    return slug ? (
        <Link
            className={className + ' wp-hover-image'}
            href={pathname + '/' + slugify(slug)}>
            {content}
        </Link>
    ) : (
        <div className={className}>{content}</div>
    )
}

export default ExpAreaCardItem
