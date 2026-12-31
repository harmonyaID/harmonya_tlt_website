'use client'

import RenderHtml from '@/component/general/RenderHtml'
import joinClassNameHelper from '@/helper/joinClassName.helper'
import ExpSlideImage from '@/page/experience/component/ExpSlideImage'
import ExpTagList from '@/page/experience/component/ExpTagList'
import { BtnLinkBasic } from '@/component/general/Button'
import * as vm from 'node:vm'
import Link from 'next/link'
import { MapPin } from 'feather-icons-react'
import { URL_GOOGLE_MAPS_DIRECTION } from '@/config/url.config'
import ValidImage from '@/component/general/ValidImage'

const ContactInformation = ({
    label,
    value,
    className,
    href = '#',
}: {
    label?: string
    value?: string
    className?: string
    href?: string
}) => {
    return (
        <div className={joinClassNameHelper('vstack gap-1', className)}>
            <p className="fs-16 text-grey-400 fw-bold mb-0">{label}</p>
            <Link
                href={href}
                target={'_blank'}
                className="fs-16 text-grey-400 fw-normal mb-0 text-break">
                {value}
            </Link>
        </div>
    )
}

const SectionExpDetailInfo = ({ content = {} }: { content?: any }) => {
    const {
        name,
        thumbnail,
        description,
        whatsapp,
        photos = [],
        mapLocationUrl,
        mapImage,
        instagram = '',
        website = '',
        tags = [],
        contactInfo = {},
    } = content || {}

    // tag yang punya nama saja; kosong -> blok tag tidak ditampilkan
    const tagList = (Array.isArray(tags) ? tags : []).filter(
        (tag: any) => tag?.name,
    )

    // console.log('content: ', content)

    return (
        <>
            <section className="py-5">
                <div className="container">
                    {/*SLIDER's*/}
                    <ExpSlideImage list={photos} />

                    {/*DETAIL INFORMATION*/}
                    <div className="row justify-content-between gx-4 gy-5">
                        <div className="col-lg-7">
                            <div className="vstack gap-4">
                                <RenderHtml
                                    className="wp-font-tt-drugs fs-48 text-grey-200"
                                    html={'<h4>INFORMATION</h4>'}
                                />

                                {/* info tag (semua tag), hanya bila ada */}
                                {tagList.length > 0 ? (
                                    <ExpTagList
                                        tags={tagList}
                                        max={tagList.length}
                                    />
                                ) : null}

                                <RenderHtml
                                    className="fs-16 text-grey-400 exp-detail-desc"
                                    html={description || ''}
                                />

                                <div className="hstack gap-3 flex-nowrap mt-4">
                                    {content?.catalogs?.length > 0
                                        ? content?.catalogs?.map((vm, idx) => (
                                              <BtnLinkBasic
                                                  target="_blank"
                                                  key={idx}
                                                  href={vm.file}
                                                  isIconArrow
                                                  className="text-uppercase border fs-14 border-neutral-400 rounded-pill px-5">
                                                  View Menu {idx + 1}
                                              </BtnLinkBasic>
                                          ))
                                        : null}
                                </div>

                                <hr />

                                <div>
                                    <RenderHtml
                                        className="wp-font-tt-drugs fs-48 text-grey-200 pb-3"
                                        html={'<h4>LOCATION</h4>'}
                                    />
                                    {/*Location*/}
                                    <div className="d-flex flex-column flex-md-row justify-content-between align-items-start gap-3 mb-3">
                                        <div className="hstack gap-2 align-items-start text-grey-300">
                                            <MapPin
                                                size="20"
                                                className="flex-shrink-0 mt-1"
                                            />
                                            <p className="fs-20 mb-0">
                                                {mapLocationUrl}
                                            </p>
                                        </div>
                                    </div>

                                    <div>
                                        {mapImage ? (
                                            <div
                                                style={{
                                                    height: '682px',
                                                    width: '100%',
                                                    position: 'relative',
                                                    overflow: 'hidden',
                                                }}>
                                                <ValidImage
                                                    src={mapImage || ''}
                                                    alt="about home"
                                                    fill
                                                    className="object-fit-contain"
                                                />
                                            </div>
                                        ) : null}
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4">
                            <div className="px-4 px-xl-5 py-4 border border-neutral-200 rounded-4">
                                <p className="fs-20 font-tt-drugs fw-semibold text-grey-200 text-center pt-3">
                                    INFO & RESERVATION
                                </p>

                                <ContactInformation
                                    label="Whatsapp"
                                    value={
                                        contactInfo && contactInfo?.whatsapp
                                            ? contactInfo.whatsapp
                                            : '-'
                                    }
                                    className="mb-3"
                                    href={
                                        contactInfo && contactInfo.whatsapp
                                            ? `https://wa.me/${contactInfo.whatsapp?.replace(/\D/g, '')}`
                                            : '#'
                                    }
                                />

                                <ContactInformation
                                    label="Instagram"
                                    value={instagram || '-'}
                                    className="mb-3"
                                    href={
                                        instagram
                                            ? `https://www.instagram.com/${instagram?.replace(/@/g, '')}`
                                            : '#'
                                    }
                                />

                                <ContactInformation
                                    label="Website"
                                    value={website || '-'}
                                    href={website || '#'}
                                />

                                {/*<ContactInformation*/}
                                {/*    label="Email"*/}
                                {/*    value="alponteristorante.lembongan@gmail.com"*/}
                                {/*/>*/}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default SectionExpDetailInfo
