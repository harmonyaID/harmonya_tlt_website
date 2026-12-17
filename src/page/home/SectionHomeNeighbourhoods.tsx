'use client'
import RenderHtml from '@/component/general/RenderHtml'
import { PropsSectionContent } from '@/type/sectionContent.type'
import Link from 'next/link'
import Image from 'next/image'
import { WrapImageHoverOverlay } from '@/component/general/WrapImage'
import { BtnBasic, CodeIconArrow } from '@/component/general/Button'
import { imgReelConfig } from '@/config/urlImage.config'
import ValidImage from '@/component/general/ValidImage'

const SectionHomeNeighbourhoods = ({ content = {} }: PropsSectionContent) => {
    const contentItems = content?.items || []
    console.log('contentItems', contentItems)
    return (
        <section
            // anchor menu navbar: /#neighbourhoods
            id="neighbourhoods"
            className="section-space-small overflow-hidden section-anchor">
            <div className="container">
                <RenderHtml
                    className="wp-general-content-head-and-desc"
                    html={content?.content || ''}
                />

                <div className="row g-4 wrap-row">
                    {contentItems?.map((vm: any, index: number) => {
                        return (
                            <div className="col-md-3" key={index}>
                                <Link
                                    className="w-100 vstack gap-3 text-grey-200 wp-hover-image"
                                    href={vm.buttonLink || '#'}>
                                    <WrapImageHoverOverlay
                                        className="section-blog-banner-reel h-580-px"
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
                                            src={vm?.image}
                                            fallbackSrc={imgReelConfig()}
                                            alt={vm.title}
                                            fill
                                            className="object-fit-cover"
                                        />
                                    </WrapImageHoverOverlay>

                                    <div className="">
                                        <p className="fs-20 wp-font-tt-drugs font-tt-drugs desc-two-line">
                                            {vm.title}
                                        </p>
                                        <p className="fs-13 text-grey-100 mb-0">
                                            {vm.description}
                                        </p>
                                    </div>
                                </Link>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
export default SectionHomeNeighbourhoods
