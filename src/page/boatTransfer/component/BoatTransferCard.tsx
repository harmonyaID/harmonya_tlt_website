'use client'
import { WrapImageHoverOverlay } from '@/component/general/WrapImage'
import {
    BtnBasic,
    BtnLinkPrimary,
    BtnPrimary,
    CodeIconArrow,
} from '@/component/general/Button'
import BGHero from '@/asset/image/default/imag-empty.svg'
import Link from 'next/link'
import Image from 'next/image'
import actionModal from '@/helper/base/actionModal.helper'
import { MDBoatTransferBooking } from '@/config/modal.config'
import { BOAT_TRANSFERS_PATH } from '@/config/pagePath.config'
import { Fragment } from 'react'
import RenderHtml from '@/component/general/RenderHtml'
import { imgReelConfig } from '@/config/urlImage.config'
import ValidImage from '@/component/general/ValidImage'

const BoatTransferCard = ({
    isSimple = false,
    onBook,
    boat,
}: {
    isSimple?: boolean
    boat: any
    onBook?: () => void
}) => {
    const detailPath = `${BOAT_TRANSFERS_PATH}/${boat?.seo?.slug}`

    const splitPercentage = (value?: string) => {
        if (!value)
            return {
                before: null,
                after: null,
            }

        const match = value.match(/(\d+(?:\.\d+)?%)(.*)/)

        return {
            before: match?.[1] ?? value,
            after: match?.[2] ?? '',
        }
    }

    const { before: percentage, after: labelPercent } = splitPercentage(
        boat.promoLabel,
    )

    return (
        <div
            className="vstack gap-4 position-relative"
            style={{ height: '100%' }}>
            {boat?.promoLabel && (
                <div className="position-absolute top-0 end-20 z-1">
                    <div className="boat-transfer-card-promo text-white font-tt-drugs text-center">
                        {percentage && (
                            <p
                                className="m-0 text-uppercase fw-medium"
                                style={{
                                    fontSize: '25px',
                                    lineHeight: '20px',
                                    letterSpacing: '3%',
                                }}>
                                {percentage}
                            </p>
                        )}

                        {labelPercent && (
                            <p
                                className="m-0 text-uppercase"
                                style={{
                                    fontSize: '12.7px',
                                    letterSpacing: '6%',
                                }}>
                                {labelPercent}
                            </p>
                        )}
                    </div>
                </div>
            )}

            <div>
                <Link
                    className="w-100 vstack gap-3 text-grey-200 wp-hover-image overflow-hidden boat-transfer-card"
                    href={detailPath}>
                    <div
                        className="overflow-hidden position-relative"
                        style={{
                            width: 'auto',
                            height: '19rem',
                        }}>
                        <WrapImageHoverOverlay
                            className="banner"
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
                                src={imgReelConfig(boat?.featuredImage)}
                                alt="about home"
                                fill
                                className="object-fit-cover"
                            />
                        </WrapImageHoverOverlay>
                    </div>
                </Link>
            </div>

            <p className="fs-32 fw-light mb-1 font-tt-drugs text-uppercase">
                {boat?.name}
            </p>

            {!isSimple && (
                <>
                    {boat?.description && (
                        <div className="fs-16 fw-light mb-1 font-tt-drugs">
                            <RenderHtml
                                className="text-clamp-3"
                                html={boat?.description?.substring(0, 200)}
                            />
                        </div>
                    )}

                    {boat?.schedule &&
                        boat?.schedule?.map((schedule, index) => (
                            <Fragment key={index}>
                                <div>
                                    <p className="font-tt-drugs mb-1 fw-medium">
                                        {schedule.from} → {schedule.to}
                                    </p>

                                    <div className="hstack gap-2">
                                        {schedule.times?.map((time, index) => (
                                            <div
                                                key={index}
                                                className="badge text-black border rounded-pill fw-300 width-fit-content">
                                                {time}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {index !== boat.schedule.length - 1 && (
                                    <hr className="m-0 p-0" />
                                )}
                            </Fragment>
                        ))}

                    <div className="hstack gap-2 mt-auto">
                        <BtnLinkPrimary
                            href={detailPath}
                            isOutline
                            className="rounded-pill fs-14 w-100">
                            MORE DETAILS
                        </BtnLinkPrimary>
                        <BtnPrimary
                            handle={onBook}
                            className="rounded-pill text-white fs-14 w-100">
                            BOOK NOW
                        </BtnPrimary>
                    </div>
                </>
            )}
        </div>
    )
}

export default BoatTransferCard
