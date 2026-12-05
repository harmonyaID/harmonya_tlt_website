import useGeneralDataList from '@/hook/useGeneralDataList.hook'
import { getPropertyList } from '@/service/api/property.api'
import PropertyLoadingList from '@/page/property/component/PropertyLoadingList'
import { slugify } from '@/helper/slugify.helper'
import Link from 'next/link'
import { WrapImageHoverOverlay } from '@/component/general/WrapImage'
import { BtnBasic, CodeIconArrow } from '@/component/general/Button'
import Image from 'next/image'
import { imgReelConfig } from '@/config/urlImage.config'
import PropertyVilla01 from '@/asset/image/villa/property-villa-01.png'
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

const PropertyOther = ({ allSlug = [] }: { allSlug?: any }) => {
    const { list, isLoading } = useGeneralDataList({
        urlAPI: () =>
            getPropertyList({
                limit: 3,
                page: 1,
            }),
    })

    return (
        <section className="section-space-small bg-white">
            <div className="container">
                <div className="pb-4">
                    <p className="fs-40 text-uppercase text-center font-tt-drugs text-grey-400">
                        Other Properties
                    </p>
                </div>

                {isLoading ? (
                    <PropertyLoadingList />
                ) : (
                    <div className="row gx-3 gy-5">
                        {list.map((vm: any, index) => {
                            const { slug, canonicalUrl } = vm.seo || {}
                            const dataElement: any = vm
                            const dataTags = vm?.tags || []

                            const fineAmenities = (passName: string) =>
                                vm?.fineAmenities
                                    ? vm.fineAmenities.some(
                                          (v: any) => v.name === passName,
                                      )
                                    : false

                            const link =
                                allSlug && allSlug[0] && slug
                                    ? '/' + allSlug[0] + '/' + slugify(slug)
                                    : '#'

                            return (
                                <div className="col-lg-4 col-md-6" key={index}>
                                    <Link
                                        className="w-100 vstack gap-3 text-grey-200 position-relative wp-hover-image overflow-hidden property-card-slider"
                                        href={
                                            canonicalUrl
                                                ? canonicalURLHelper(
                                                      canonicalUrl,
                                                  )
                                                : link
                                        }>
                                        <WrapImageHoverOverlay
                                            className="banner"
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
                                                src={dataElement?.coverPhoto}
                                                fallbackSrc={imgReelConfig()}
                                                alt={
                                                    dataElement.nickname ||
                                                    'Property'
                                                }
                                                fill
                                                className="object-fit-cover"
                                            />
                                        </WrapImageHoverOverlay>

                                        <div className="">
                                            <p className="fs-20 text-primary mb-0">
                                                {dataElement?.type?.name || ''}
                                            </p>

                                            <p className="fs-24 mb-1 font-tt-drugs desc-two-line">
                                                {dataElement?.nickname || ''}
                                            </p>
                                            {dataElement?.area?.name && (
                                                <p className="fs-13 font-tt-drugs mb-0">
                                                    {dataElement.area.name}
                                                </p>
                                            )}
                                            <p className="fs-13 wp-font-tt-drugs mb-3">
                                                {dataElement?.description || ''}
                                            </p>

                                            <div className="hstack gap-3 flex-wrap mb-3 text-grey-200">
                                                <PropertyAmities
                                                    icon={<IconPropertyBad />}
                                                    value={
                                                        // vm?.rooms
                                                        //     ? countTotalBeds(
                                                        //           vm.rooms,
                                                        //       )
                                                        //     : '0'
                                                        vm?.bedrooms || '0'
                                                    }
                                                />
                                                <PropertyAmities
                                                    icon={<IconPropertyGuest />}
                                                    value={vm.occupancy || '0'}
                                                />
                                                {fineAmenities('Dine In') ? (
                                                    <PropertyAmities
                                                        icon={
                                                            <IconPropertyEat />
                                                        }
                                                        value="Dine In"
                                                    />
                                                ) : null}
                                                {fineAmenities('Pool') ? (
                                                    <PropertyAmities
                                                        icon={
                                                            <IconPropertyPool />
                                                        }
                                                        value="Pool"
                                                    />
                                                ) : null}
                                            </div>

                                            <div className="hstack gap-2 flex-wrap">
                                                {dataTags.map(
                                                    (tag: any, idx: number) => (
                                                        <BadgeTag key={idx}>
                                                            {tag.name}
                                                        </BadgeTag>
                                                    ),
                                                )}
                                            </div>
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
                )}
            </div>
        </section>
    )
}

export default PropertyOther
