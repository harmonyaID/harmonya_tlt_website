'use client'

import Breadcrumb from '@/component/general/Breadcrumb'
import { SectionTitle } from '@/component/text/Heading'
import {
    BtnBasic,
    BtnLinkPrimary,
    BtnPrimary,
    CodeIconArrow,
} from '@/component/general/Button'
import Image from 'next/image'
import BGHero from '@/asset/image/dummy/offer-last-bg-hero-half.jpg'
import SwipeSlideBanner from '@/component/swiperSlide/SwipeSlideBanner'
import Link from 'next/link'
import { WrapImageHoverOverlay } from '@/component/general/WrapImage'
import { imgReelConfig } from '@/config/urlImage.config'
import BoatTransferCard from '@/page/boatTransfer/component/BoatTransferCard'
import BoatTransferCustomInfo from '@/page/boatTransfer/component/BoatTransferCustomInfo'
import BoatTransferBookingModal from '@/page/boatTransfer/component/BoatTransferBookingModal'
import actionModal from '@/helper/base/actionModal.helper'
import { MDBoatTransferBooking } from '@/config/modal.config'
import RenderHtml from '@/component/general/RenderHtml'
import TextReadMore from '@/component/general/TextReadMore'
import { useEffect, useMemo, useState } from 'react'
import { getBoatList } from '@/service/api/boatTransfer.api'
import { isSuccess } from '@/helper/base/condition.helper'
import ValidImage from '@/component/general/ValidImage'
import { pushToDataLayer } from '@/helper/gtm.helper'
import { GTM_BOAT_BEGIN_BOOKING, GTM_BOAT_VIEW } from '@/config/gtm.config'

const BoatTransferDetail = ({ detail }: { detail: any }) => {
    const [otherBoats, setOtherBoats] = useState([])

    const photos = useMemo(() => {
        return detail?.photos
            ?.sort((a, b) => a.order - b.order)
            .map((photo) => ({
                image: photo?.photo,
                title: 'Photo ' + photo.order,
            }))
    }, [detail])

    const _handleGetOtherBoats = () => {
        getBoatList({
            boatComponentTypeIds: [detail?.boatComponentType?.id],
            limit: 3,
            isRandom: true,
        }).then((res) => {
            if (isSuccess(res)) {
                setOtherBoats(res.result)
            }
        })
    }

    const _handleBook = () => {
        actionModal(MDBoatTransferBooking)
        pushToDataLayer({
            event: GTM_BOAT_BEGIN_BOOKING + detail?.seo?.slug,
            boat: detail,
        })
    }

    useEffect(() => {
        _handleGetOtherBoats()

        pushToDataLayer({
            event: GTM_BOAT_VIEW + detail?.seo?.slug,
            boat: detail,
        })
    }, [])

    return (
        <>
            <div className="container-fluid px-5 py-3 font-tt-drugs fs-16 fw-light">
                <Breadcrumb />
            </div>
            <section className="section-space-small font-tt-drugs boat-transfer-color">
                <div className="container">
                    <SectionTitle className=" text-uppercase fs-32 fw-light mb-5">
                        About The Boat
                    </SectionTitle>

                    {detail?.schedule && (
                        <div className="hstack gap-4 mb-5">
                            {detail?.schedule?.map((vm, index) => (
                                <div
                                    className="border rounded-3 px-5 py-2"
                                    key={index}>
                                    <div className="vstack gap-2">
                                        <p className="m-0 fw-semibold">
                                            {vm.from} → {vm.to}
                                        </p>
                                        <p className="m-0">
                                            {vm.times?.join(', ')}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    <div>
                        <TextReadMore classNameButton="mt-3">
                            <RenderHtml html={detail?.description} />
                        </TextReadMore>

                        <div className="hstack gap-2 mt-4 width-fit-content">
                            {detail?.priceFiles?.length > 0 && (
                                <BtnLinkPrimary
                                    target="_blank"
                                    href={detail?.priceFiles?.[0]?.file || '#'}
                                    isOutline
                                    className="rounded-pill text-uppercase fs-14 w-100 text-nowrap px-5">
                                    View Pricelist
                                </BtnLinkPrimary>
                            )}
                            <BtnPrimary
                                handle={_handleBook}
                                className="rounded-pill text-uppercase text-white fs-14 w-100 text-nowrap px-5">
                                BOOK NOW
                            </BtnPrimary>
                        </div>
                    </div>
                </div>
            </section>

            <section className=" font-tt-drugs">
                <div className="container">
                    {detail?.customInformations?.length ? (
                        <SectionTitle className=" text-uppercase fs-32 fw-light mb-5">
                            Price
                        </SectionTitle>
                    ) : null}

                    {detail?.promoPhotos?.length > 0 && (
                        <>
                            <div className="boat-transfer-banner-sm">
                                <ValidImage
                                    src={imgReelConfig(
                                        detail?.promoPhotos?.[0]?.file,
                                    )}
                                    alt="about home"
                                    fill
                                    priority
                                    className="object-fit-cover"
                                />

                                {/*<div className="px-50 position-relative d-flex flex-column justify-content-center align-items-end h-100 text-white">*/}
                                {/*    <div>*/}
                                {/*        <div className="vstack gap-1">*/}
                                {/*            <div className="discount hstack align-items-end  font-tt-drugs">*/}
                                {/*                <h1 className="mb-0 p-0">20</h1>*/}
                                {/*                <div className="vstack justify-content-end">*/}
                                {/*                    <h4 className="mb-0 p-0 fw-bold">*/}
                                {/*                        % OFF*/}
                                {/*                    </h4>*/}
                                {/*                    <p className="mb-0 p-0">*/}
                                {/*                        BOAT TRANSFER*/}
                                {/*                    </p>*/}
                                {/*                </div>*/}
                                {/*            </div>*/}

                                {/*            <div className="bg-white bookings text-uppercase text-black px-3 py-2  font-tt-drugs">*/}
                                {/*                With accommodation bookings*/}
                                {/*            </div>*/}

                                {/*            <p className="mb-0 text-center exclude">*/}
                                {/*                *exclude private boat transfers*/}
                                {/*            </p>*/}
                                {/*        </div>*/}
                                {/*    </div>*/}
                                {/*</div>*/}
                            </div>
                        </>
                    )}

                    {detail?.customInformations?.length ? (
                        <div className="row mt-70">
                            {detail?.customInformations?.map((info, index) => (
                                <div className="col-md-6" key={index}>
                                    <BoatTransferCustomInfo info={info} />
                                </div>
                            ))}
                        </div>
                    ) : null}
                </div>
            </section>

            <section className="section-space-small font-tt-drugs">
                {detail?.mapImage && (
                    <div className="container">
                        <SectionTitle className=" text-uppercase fs-32 fw-light mb-5">
                            Ferry Route
                        </SectionTitle>

                        <div
                            style={{
                                height: '682px',
                                width: '100%',
                                position: 'relative',
                                overflow: 'hidden',
                            }}>
                            <ValidImage
                                src={detail?.mapImage || ''}
                                alt="about home"
                                fill
                                className="object-fit-contain"
                            />
                        </div>
                    </div>
                )}

                <div className="container-fluid mt-70 px-5">
                    <SwipeSlideBanner
                        items={photos}
                        breakpoints={{
                            576: { slidesPerView: 2, spaceBetween: 20 },
                            992: { slidesPerView: 3, spaceBetween: 24 },
                            1200: { slidesPerView: 2.5, spaceBetween: 24 },
                        }}
                        swiperConfig={{
                            loop: true,
                        }}
                        contentElement={(dataElement: any) => (
                            <>
                                <div className="w-100 vstack gap-3 text-grey-200 wp-hover-image">
                                    <WrapImageHoverOverlay className="section-boat-banner-reel">
                                        <ValidImage
                                            src={imgReelConfig(
                                                dataElement?.image,
                                            )}
                                            alt={dataElement.title}
                                            fill
                                            className="object-fit-cover"
                                        />
                                    </WrapImageHoverOverlay>
                                </div>
                            </>
                        )}
                    />
                </div>
            </section>

            <section className="section-space-small bg-neutral-100 font-tt-drugs">
                <div className="container">
                    <SectionTitle className="text-center text-uppercase fs-32 fw-light mb-5">
                        Discover other boats
                    </SectionTitle>

                    <div className="mt-70">
                        <div className="row boat-transfer-card-g ">
                            {otherBoats.slice(0, 3).map((boat) => (
                                <div className="col-md-4 col-12" key={boat.id}>
                                    <BoatTransferCard isSimple boat={boat} />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <BoatTransferBookingModal boatId={detail?.id} />
        </>
    )
}

export default BoatTransferDetail
