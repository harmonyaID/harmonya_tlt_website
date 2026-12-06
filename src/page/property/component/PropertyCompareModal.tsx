'use client'
import { Check, X } from 'feather-icons-react'
import { MDPropertyCompare } from '@/config/modal.config'
import ValidImage from '@/component/general/ValidImage'
import { imgReelConfig } from '@/config/urlImage.config'
import { BtnLinkPrimary } from '@/component/general/Button'
import IconPropertyBad from '@/component/icon/IconPropertyBad'
import IconPropertyBath from '@/component/icon/IconPropertyBath'
import IconPropertyGuest from '@/component/icon/IconPropertyGuest'
import PropertyAmities from '@/page/property/component/PropertyAmities'
import {
    MAX_PROPERTY_COMPARE,
    getCompareId,
} from '@/page/property/hook/usePropertyCompare'
import actionModal from '@/helper/base/actionModal.helper'

const plural = (value: number, label: string) =>
    `${value} ${label}${value === 1 ? '' : 's'}`

const PropertyCompareModal = ({
    list = [],
    isLoading = false,
    onRemove,
    getDetailUrl,
}: {
    list?: any[]
    isLoading?: boolean
    onRemove: (guestyId?: string | null) => void
    getDetailUrl: (property: any) => string
}) => {
    // gabungan semua amenities dari property yang dibandingkan
    const facilities: string[] = Array.from(
        new Set(
            list.flatMap((vm) =>
                (vm?.amenities || []).map((a: any) => a?.name).filter(Boolean),
            ),
        ),
    )

    const hasFacility = (vm: any, name: string) =>
        (vm?.amenities || []).some((a: any) => a?.name === name)

    return (
        <div
            className="modal fade property-compare-modal"
            id={MDPropertyCompare}
            tabIndex={-1}
            aria-labelledby="modalPropertyCompare"
            aria-hidden="true">
            <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable modal-xl">
                <div className="modal-content rounded-0 border-0">
                    <div className="modal-header border-0 justify-content-center position-relative pt-5 pb-3">
                        <p
                            id="modalPropertyCompare"
                            className="modal-title font-tt-drugs fs-md-32 fs-24 text-grey-200 text-uppercase mb-0">
                            Compare Properties
                        </p>

                        <button
                            type="button"
                            className="btn-close position-absolute"
                            style={{ top: '20px', right: '20px' }}
                            data-bs-dismiss="modal"
                            aria-label="Close"></button>
                    </div>

                    <div className="modal-body px-md-5 px-3 pb-5 font-tt-drugs">
                        {isLoading ? (
                            <div className="row g-4">
                                {Array.from({
                                    length: MAX_PROPERTY_COMPARE,
                                }).map((_, i) => (
                                    <div className="col-md-4" key={i}>
                                        <div className="vstack gap-2 placeholder-glow">
                                            <span
                                                className="placeholder bg-neutral-300 col-12"
                                                style={{
                                                    height: '180px',
                                                }}></span>
                                            <span className="placeholder bg-neutral-300 col-4"></span>
                                            <span className="placeholder bg-neutral-300 col-8"></span>
                                            <span className="placeholder bg-neutral-300 col-6"></span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : !list.length ? (
                            <p className="text-center text-grey-400 mb-0">
                                No property to compare.
                            </p>
                        ) : (
                            <div className="row g-0 property-compare-grid">
                                {list.map((vm) => (
                                    <div
                                        className="col-md-4 property-compare-col"
                                        key={getCompareId(vm)}>
                                        <div className="vstack h-100 px-md-3 py-3 py-md-0">
                                            <div className="property-compare-image">
                                                <ValidImage
                                                    src={vm?.coverPhoto}
                                                    fallbackSrc={imgReelConfig()}
                                                    alt={
                                                        vm?.nickname ||
                                                        'Property'
                                                    }
                                                    fill
                                                    className="object-fit-cover"
                                                />
                                                <button
                                                    type="button"
                                                    className="property-compare-remove"
                                                    aria-label="Remove from compare"
                                                    onClick={() =>
                                                        onRemove(getCompareId(vm))
                                                    }>
                                                    <X size={14} />
                                                </button>
                                            </div>

                                            <div className="pt-3 pb-2 border-bottom">
                                                <p className="fs-14 text-primary mb-0">
                                                    {vm?.type?.name || ''}
                                                </p>
                                                <p className="fs-16 text-grey-200 text-uppercase mb-0 desc-two-line">
                                                    {vm?.nickname || ''}
                                                </p>
                                            </div>

                                            <div className="pt-3">
                                                <p className="fs-14 text-grey-200 text-uppercase mb-2">
                                                    Overview
                                                </p>
                                                <div className="vstack gap-2 fs-14 text-grey-400">
                                                    <PropertyAmities
                                                        icon={
                                                            <IconPropertyBad />
                                                        }
                                                        value={plural(
                                                            Number(
                                                                vm?.bedrooms,
                                                            ) || 0,
                                                            'Bedroom',
                                                        )}
                                                    />
                                                    <PropertyAmities
                                                        icon={
                                                            <IconPropertyBath />
                                                        }
                                                        value={plural(
                                                            Number(
                                                                vm?.bathrooms,
                                                            ) || 0,
                                                            'Bathroom',
                                                        )}
                                                    />
                                                    <PropertyAmities
                                                        icon={
                                                            <IconPropertyGuest />
                                                        }
                                                        value={`Max ${
                                                            vm?.occupancy || 0
                                                        } Guests`}
                                                    />
                                                </div>
                                            </div>

                                            {facilities.length ? (
                                                <div className="pt-4">
                                                    <p className="fs-14 text-grey-200 text-uppercase mb-2">
                                                        Facilities
                                                    </p>
                                                    <div className="vstack gap-1 fs-14">
                                                        {facilities.map(
                                                            (name) => {
                                                                const isHave =
                                                                    hasFacility(
                                                                        vm,
                                                                        name,
                                                                    )
                                                                return (
                                                                    <div
                                                                        key={
                                                                            name
                                                                        }
                                                                        className={`hstack gap-2 ${
                                                                            isHave
                                                                                ? 'text-primary'
                                                                                : 'text-grey-400 opacity-50'
                                                                        }`}>
                                                                        {isHave ? (
                                                                            <Check
                                                                                size={
                                                                                    14
                                                                                }
                                                                            />
                                                                        ) : (
                                                                            <X
                                                                                size={
                                                                                    14
                                                                                }
                                                                            />
                                                                        )}
                                                                        {name}
                                                                    </div>
                                                                )
                                                            },
                                                        )}
                                                    </div>
                                                </div>
                                            ) : null}

                                            <div className="mt-auto pt-4">
                                                <BtnLinkPrimary
                                                    href={getDetailUrl(vm)}
                                                    className="w-100 rounded-pill text-uppercase fs-14"
                                                    onClick={() =>
                                                        actionModal(
                                                            MDPropertyCompare,
                                                            true,
                                                        )
                                                    }>
                                                    View
                                                </BtnLinkPrimary>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default PropertyCompareModal
