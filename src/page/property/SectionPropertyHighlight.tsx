'use client'

import Image from 'next/image'
import Banner from '@/asset/image/villa/feature-banner.jpg'
import { SectionTitle } from '@/component/text/Heading'
import { BtnIcon, BtnLinkBasic } from '@/component/general/Button'
import ValidImage from '@/component/general/ValidImage'

const SectionPropertyHighlight = ({ content = {} }: { content?: any }) => {
    return (
        <>
            <section className="bg-neutral-100 section-space-small">
                <div className="container">
                    <div className="hstack flex-wrap flex-md-nowrap gap-5 justify-content-between">
                        <div className="w-md-50 w-100">
                            <ValidImage
                                style={{
                                    width: '100%',
                                }}
                                src={Banner}
                                className="h-100 object-cover"
                                alt="villa stay"
                            />
                        </div>
                        <div className="w-md-50 w-100">
                            <div className="py-5 px-5">
                                <p className="fs-16 text-green-300">
                                    Featured Stay
                                </p>
                                <SectionTitle className="font-tt-drugs pb-3">
                                    ARNA SUITES & OCEAN LOUNGE
                                </SectionTitle>
                                <p className="mb-0 text-grey-100 fs-16">
                                    Inspired by the carefree spirit of the
                                    Australian beach house, Capella Lodge has
                                    nine contemporary, island-styled suites
                                    designed to reflect Lord Howe’s pristine
                                    natural environment. Capella Lodge is the
                                    only island accommodation that offers
                                    spectacular views of the Pacific Ocean and
                                    towering
                                </p>

                                <BtnLinkBasic className="btn-outline-grey-100 mt-5 rounded-pill">
                                    <BtnIcon>RESORT DETAILS</BtnIcon>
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
