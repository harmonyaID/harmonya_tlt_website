'use client'

import Image from 'next/image'
import Banner from '@/asset/image/villa/feature-banner.jpg'
import { SectionTitle } from '@/component/text/Heading'
import { BtnIcon, BtnLinkBasic } from '@/component/general/Button'
import ValidImage from '@/component/general/ValidImage'
import RenderHtml from '@/component/general/RenderHtml'

const SectionPropertyHighlight = ({ content = {} }: { content?: any }) => {
    return (
        <>
            <section className="bg-neutral-100 section-space-smallP py-5">
                <div className="container py-4">
                    <div className="row gx-4 gy-4 align-items-center">
                        <div className="col-md-6">
                            <div className="property-stay-highlight-banner position-relative w-100">
                                <ValidImage
                                    src={Banner}
                                    className="w-100 h-100 object-cover"
                                    alt="villa stay"
                                    fill
                                />
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="ps-md-5 ms-md-4">
                                <p className="fs-16 text-green-300">
                                    {content?.label || ''}
                                </p>
                                <SectionTitle className="font-tt-drugs pb-3 text-uppercase">
                                    {content?.title || ''}
                                </SectionTitle>
                                {/*<p className="mb-0 text-grey-100 fs-16">*/}
                                {/*    Inspired by the carefree spirit of the*/}
                                {/*    Australian beach house, Capella Lodge has nine*/}
                                {/*    contemporary, island-styled suites designed to*/}
                                {/*    reflect Lord Howe’s pristine natural*/}
                                {/*    environment. Capella Lodge is the only island*/}
                                {/*    accommodation that offers spectacular views of*/}
                                {/*    the Pacific Ocean and towering*/}
                                {/*</p>*/}
                                <RenderHtml
                                    html={content?.description || ''}
                                    className="fs-16 text-grey-100"
                                />

                                <BtnLinkBasic
                                    href={content?.buttonLink || '#'}
                                    className="btn-outline-grey-100 mt-5 rounded-pill text-uppercase">
                                    <BtnIcon>{content.buttonText}</BtnIcon>
                                </BtnLinkBasic>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default SectionPropertyHighlight
