'use client'

import TemplatePageBaseLayout from '@/component/layout/TemplatePageBase.layout'
import Image from 'next/image'
import { imgLandscapeConfig } from '@/config/urlImage.config'
import BGHero404 from '@/asset/image/default/bg-thank-u-page.jpeg'
import { BtnLinkBasic, BtnLinkPrimary } from '@/component/general/Button'
import { ReactNode } from 'react'

const ThankYouPageTemplate = ({
    title,
    description,
    button1,
    button2,
}: {
    title: string
    description: ReactNode
    button1?: {
        path: string
        label: string
    }
    button2?: {
        path: string
        label: string
    }
}) => {
    return (
        <TemplatePageBaseLayout isBgTransparent isSecondFooter={false}>
            <section className="section-thank-you-page bg-green-500 ">
                <div className="">
                    <Image
                        src={imgLandscapeConfig(BGHero404)}
                        className="h-100 object-fit-cover thank-you-overlay"
                        // section min. 90vh, foto 3:2 -> lebar foto 135vh di layar tegak
                        sizes="(max-aspect-ratio: 3/2) 135vh, 100vw"
                        alt={
                            'The Lembongan Traveller - Your Guide to Nusa Lembongan'
                        }
                        fill
                    />
                </div>

                <div className="thank-you-content text-center">
                    <div className="vstack w-100 gap-5 justify-content-center align-items-center">
                        <h1 className="thank-you-title font-tt-drugs text-white text-uppercase">
                            {title}
                        </h1>

                        <div className="thank-you-desc mx-auto">
                            {description}
                        </div>

                        <div className="hstack flex-wrap gap-3 justify-content-center text-uppercase">
                            {button2 && (
                                <BtnLinkBasic
                                    style={{
                                        padding: '.85rem 1.5rem',
                                    }}
                                    href={button2?.path}
                                    className="btn-outline-white rounded-pill">
                                    {button2?.label}
                                </BtnLinkBasic>
                            )}

                            {button1 && (
                                <BtnLinkPrimary
                                    href={button1?.path}
                                    style={{
                                        padding: '.80rem 1.9rem',
                                    }}
                                    className="rounded-pill ">
                                    {button1?.label}
                                </BtnLinkPrimary>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </TemplatePageBaseLayout>
    )
}

export default ThankYouPageTemplate
