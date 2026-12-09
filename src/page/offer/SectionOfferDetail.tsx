'use client'

import Breadcrumb from '@/component/general/Breadcrumb'
import RenderHtml from '@/component/general/RenderHtml'
import SectionContent from '@/component/general/SectionContent'
import Link from 'next/link'
import { BtnBasic, CodeIconArrow } from '@/component/general/Button'
import Image from 'next/image'
import { imgReelConfig } from '@/config/urlImage.config'
import PropertyVilla01 from '@/asset/image/villa/property-villa-01.png'
import { WrapImageHoverOverlay } from '@/component/general/WrapImage'
import PropertyAmities from '@/page/property/component/PropertyAmities'
import IconPropertyBad from '@/component/icon/IconPropertyBad'
import IconPropertyGuest from '@/component/icon/IconPropertyGuest'
import IconPropertyEat from '@/component/icon/IconPropertyEat'
import IconPropertyPool from '@/component/icon/IconPropertyPool'
import { BadgeTag } from '@/component/general/Badge'
import {
    IconPropertyBestPrice,
    IconPropertyNewResort,
} from '@/component/general/IconSvg'
import canonicalURLHelper from '@/helper/canonicalURL.helper'
import { countTotalBeds } from '@/helper/count.helper'
import ValidImage from '@/component/general/ValidImage'
import { currencyHelper } from '@/helper/currency.helper'

const SectionOfferDetail = ({ detail = {} }: { detail?: any }) => {
    const properties = detail?.properties || []

    return (
        <>
            <section className="bg-white pt-5">
                <div className="container">
                    <Breadcrumb isLabelHome />
                </div>
            </section>
            <section className="py-5 bg-white">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-md-10 wp-content-blog">
                            {/*{detail?.excerpt ? (*/}
                            {/*    <SectionContent>*/}
                            {/*        <RenderHtml*/}
                            {/*            className="render-content"*/}
                            {/*            html={detail.excerpt}*/}
                            {/*        />*/}
                            {/*    </SectionContent>*/}
                            {/*) : null}*/}

                            {detail?.content ? (
                                <SectionContent isBorderBottom={false}>
                                    <RenderHtml
                                        className="render-content"
                                        html={detail?.content || ''}
                                    />
                                </SectionContent>
                            ) : null}

                            <div className="py-4 row gx-4 gy-5">
                                {properties.map((vm, index) => {
                                    const { canonicalUrl } = vm?.seo || {}
                                    const dataTags = vm?.tags || []
                                    return (
                                        <div
                                            key={index}
                                            className="col-lg-4 col-md-6">
                                            <Link
                                                className="w-100 vstack gap-3 text-grey-200 position-relative wp-hover-image overflow-hidden property-card-slider"
                                                href={
                                                    canonicalUrl
                                                        ? canonicalURLHelper(
                                                              canonicalUrl,
                                                          )
                                                        : '#'
                                                }>
                                                <div
                                                    style={{
                                                        width: 'auto',
                                                        height: '250px',
                                                    }}
                                                    className="overflow-hidden position-relative">
                                                    <WrapImageHoverOverlay
                                                        className="h-100"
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
                                                            src={imgReelConfig(
                                                                vm.coverPhoto ||
                                                                    '',
                                                            )}
                                                            alt={
                                                                vm?.nickname ||
                                                                'Experience'
                                                            }
                                                            fill
                                                            className="object-fit-cover"
                                                        />
                                                    </WrapImageHoverOverlay>
                                                </div>

                                                <div className="">
                                                    <p className="fs-24 mb-1 wp-font-tt-drugs desc-two-line">
                                                        {vm.nickname || ''}
                                                    </p>

                                                    <div className="hstack gap-3 flex-wrap mb-2 text-grey-200">
                                                        <PropertyAmities
                                                            icon={
                                                                <IconPropertyBad />
                                                            }
                                                            value={
                                                                // vm?.rooms
                                                                //     ? countTotalBeds(
                                                                //           vm.rooms,
                                                                //       )
                                                                //     : '0'
                                                                vm?.bedrooms ||
                                                                '0'
                                                            }
                                                        />
                                                        <PropertyAmities
                                                            icon={
                                                                <IconPropertyGuest />
                                                            }
                                                            value={vm.occupancy}
                                                        />
                                                        <PropertyAmities
                                                            icon={
                                                                <IconPropertyEat />
                                                            }
                                                            value="Dine In"
                                                        />
                                                        <PropertyAmities
                                                            icon={
                                                                <IconPropertyPool />
                                                            }
                                                            value="Pool"
                                                        />
                                                    </div>

                                                    {/*<div className="hstack gap-2 flex-wrap">*/}
                                                    {/*    {dataTags.map(*/}
                                                    {/*        (*/}
                                                    {/*            tag: any,*/}
                                                    {/*            idx: number,*/}
                                                    {/*        ) => (*/}
                                                    {/*            <BadgeTag*/}
                                                    {/*                key={idx}>*/}
                                                    {/*                {tag.name}*/}
                                                    {/*            </BadgeTag>*/}
                                                    {/*        ),*/}
                                                    {/*    )}*/}
                                                    {/*</div>*/}
                                                </div>

                                                <div>
                                                    <p className="m-0 fs-14 color-555">
                                                        Starting From
                                                    </p>
                                                    <p className="m-0 fs-20 font-tt-drugs">
                                                        {currencyHelper(
                                                            vm?.price
                                                                ?.weekdayBasePrice,
                                                            {
                                                                currency:
                                                                    vm.currency,
                                                            },
                                                        )}
                                                    </p>
                                                </div>

                                                {/*Label*/}
                                                <div className="position-absolute top-0 end-0 pe-3">
                                                    <div className="hstack gap-3">
                                                        {vm.isPopular ? (
                                                            <IconPropertyBestPrice />
                                                        ) : null}
                                                        {vm.isNewVilla ? (
                                                            <IconPropertyNewResort />
                                                        ) : null}
                                                    </div>
                                                </div>
                                            </Link>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default SectionOfferDetail
