'use client'

import ExpTagList from '@/page/experience/component/ExpTagList'
import FooterLayout from '@/component/layout/Footer.layout'
import SectionHeroSecondInfo from '@/component/general/SectionHeroSecondInfo'
import ImgDefault from '@/asset/image/default/blog-hero-banner-default.jpg'
import ImgCard from '@/asset/image/default/blog-thumbnail-default.jpg'
import ValidImage from '@/component/general/ValidImage'
import SliderBannerWithTopNav from '@/component/swiperSlide/SliderBannerWithTopNav'
import { imgReelConfig } from '@/config/urlImage.config'
import {
    BtnBasic,
    BtnLinkBasic,
    CodeIconArrow,
} from '@/component/general/Button'
import { WrapImageHoverOverlay } from '@/component/general/WrapImage'
import { IconGuest } from '@/page/propertyVariant/component/PropertyVariantIcons'
import RenderHtml from '@/component/general/RenderHtml'
import PropertyAmities from '@/page/property/component/PropertyAmities'
import IconPropertyBad from '@/component/icon/IconPropertyBad'
import { countTotalBeds } from '@/helper/count.helper'
import IconPropertyGuest from '@/component/icon/IconPropertyGuest'
import IconPropertyEat from '@/component/icon/IconPropertyEat'
import IconPropertyPool from '@/component/icon/IconPropertyPool'
import {
    IconPropertyBestPrice,
    IconPropertyNewResort,
} from '@/component/general/IconSvg'
import Link from 'next/link'
import { slugify } from '@/helper/slugify.helper'
import {
    EXPERIENCE_PATH,
    NEIGHBOURHOOD,
    PROPERTY_PATH,
    STAY_PATH,
} from '@/config/pagePath.config'
import { getListExpArea, getListExpTypes } from '@/service/api/experience.api'
import { isSuccess } from '@/helper/base/condition.helper'
import { useEffect, useState } from 'react'
import NeighbourhoodMap from '@/page/neighbourhood/component/NeighbourhoodMap'
import PropertySectionTab from '@/common/dataFeature/tab/PropertySectionTab'
import { stripHtml } from '@/helper/string.helper'

const NeighbourhoodDetail = ({ detail }: { detail: any }) => {
    const [otherAreas, setOtherAreas] = useState([])
    const [typeEat, setTypeEat] = useState<any>()

    const _handleGetOtherArea = (typeId: number) => {
        getListExpArea({
            isRandom: 1,
            limit: 4,
            page: 1,
            experienceTypeId: typeId,
            excludeIds: detail?.id,
        }).then((res) => {
            if (isSuccess(res)) {
                setOtherAreas(res.result)
            }
        })
    }

    const _handleGetType = () => {
        getListExpTypes({
            search: 'eat',
        }).then((res) => {
            if (isSuccess(res)) {
                setTypeEat(res.result?.[0])
            }
        })
    }

    const tabs = [
        { id: 'gettingHere', label: 'Getting Here', show: true },
        { id: 'thingsToSeeAndDo', label: 'Things to See & Do', show: true },
        { id: 'eatAndDrink', label: 'Eat & Drink', show: true },
        { id: 'stay', label: 'Stay', show: true },
        {
            id: 'exploreNeighbourhood',
            label: 'Explore Neighborhood',
            show: true,
        },
    ]

    // console.log(detail?.seo?.slug, detail?.experienceSection1)
    useEffect(() => {
        _handleGetType()
    }, [])

    useEffect(() => {
        if (typeEat) {
            _handleGetOtherArea(typeEat?.id)
        }
    }, [typeEat])

    return (
        <>
            <div className="mt-5">
                <PropertySectionTab tabs={tabs} isCenter />
            </div>

            <div className="section-space-small mt-70" id="gettingHere">
                <div className="container">
                    <div className="row g-5">
                        <div className="col-md-6">
                            <div className="font-tt-drugs color-555">
                                <RenderHtml html={detail?.description} />
                            </div>

                            <div className="mt-5">
                                {detail?.customInformations?.[0]?.customInformations?.map(
                                    (info, idx) => (
                                        <div
                                            className="m-0 fs-20 color-555 border-bottom py-4 hstack gap-4"
                                            key={idx}>
                                            <div>
                                                <ValidImage
                                                    alt={info.name}
                                                    src={info.icon}
                                                    width={45}
                                                    height={45}
                                                />
                                            </div>
                                            <div>
                                                <span
                                                    className="text-nowrap"
                                                    style={{
                                                        fontWeight: '700',
                                                    }}>
                                                    {info.name}:
                                                </span>{' '}
                                                {info.value}
                                            </div>
                                        </div>
                                    ),
                                )}
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div
                                className="overflow-hidden position-relative"
                                style={{
                                    maxWidth: '658px',
                                    height: '771px',
                                }}>
                                <ValidImage
                                    alt=""
                                    src={detail?.banner}
                                    fill
                                    className="object-fit-cover"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {detail?.mapImage ? (
                <div className="section-space-small mt-70">
                    <NeighbourhoodMap
                        src={detail.mapImage}
                        title={detail?.name}
                    />
                </div>
            ) : null}

            <div className="section-space-small" id="thingsToSeeAndDo">
                <div className="container">
                    <div className="w-75">
                        <h1 className="fs-48 font-tt-drugs text-uppercase color-555">
                            Things to See & Do
                        </h1>

                        {/*<p className="fs-20 fw-light">*/}
                        {/*    Nusa Lembongan has become one of Bali’s most*/}
                        {/*    sought-after retreat destinations. Just 30 minutes*/}
                        {/*    by fast boat from Bali, the island offers a peaceful*/}
                        {/*    setting for yoga retreats,*/}
                        {/*</p>*/}
                    </div>

                    <div>
                        <SliderBannerWithTopNav
                            list={detail?.experienceSection1}
                            breakpoints={{
                                576: {
                                    slidesPerView: 2,
                                    spaceBetween: 20,
                                    loop: true,
                                },
                                992: {
                                    slidesPerView: 3,
                                    spaceBetween: 24,
                                    loop: true,
                                },
                                1200: {
                                    slidesPerView: 4,
                                    spaceBetween: 24,
                                    loopAdditionalSlides: 100,
                                    loop: true,
                                },
                            }}
                            content={(vm) => {
                                const path =
                                    EXPERIENCE_PATH +
                                    '/' +
                                    vm?.type?.seo?.slug +
                                    '/' +
                                    (vm?.areaSlug || detail?.seo?.slug) +
                                    '/' +
                                    vm?.seo?.slug

                                return (
                                    <div
                                        key={vm.id}
                                        className="overflow-hidden vstack gap-2 h-100">
                                        <Link
                                            href={path}
                                            style={{
                                                width: 'auto',
                                                height: '577px',
                                            }}
                                            className="overflow-hidden position-relative d-block">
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
                                                        vm.thumbnail || '',
                                                    )}
                                                    alt={
                                                        vm?.name || 'Experience'
                                                    }
                                                    fill
                                                    className="object-fit-cover"
                                                />
                                            </WrapImageHoverOverlay>
                                        </Link>
                                        <p className="color-555 m-0 font-tt-drugs fs-24 text-uppercase mt-2 text-truncate">
                                            {vm?.name}
                                        </p>
                                        <p className="m-0 fs-16 fw-light color-555 desc-two-line">
                                            {vm?.excerpt}
                                        </p>
                                    </div>
                                )
                            }}
                        />
                    </div>
                </div>
            </div>

            <div className="section-space-small" id="eatAndDrink">
                <div className="container">
                    <div className="hstack justify-content-between">
                        <h1 className="text-uppercase fs-48 font-tt-drugs color-555">
                            Places we love
                        </h1>
                        {/*<p className="m-0 fs-20 fw-light w-50">*/}
                        {/*    Nusa Lembongan has become one of Bali’s most*/}
                        {/*    sought-after retreat destinations. Just 30 minutes*/}
                        {/*    by fast boat from Bali, the island offers a peaceful*/}
                        {/*    setting for yoga retreats,*/}
                        {/*</p>*/}
                    </div>

                    <BtnLinkBasic
                        isIconArrow
                        className="text-uppercase border fs-14 border-neutral-400 rounded-pill"
                        href={`${EXPERIENCE_PATH}/${detail?.experienceSection2?.[0]?.type?.seo?.slug}`}
                        style={{
                            padding: '1em 1.5em',
                        }}>
                        All Restaurant
                    </BtnLinkBasic>

                    <div>
                        <SliderBannerWithTopNav
                            list={detail?.experienceSection2}
                            breakpoints={{
                                576: {
                                    slidesPerView: 2,
                                    spaceBetween: 20,
                                    loop: true,
                                },
                                992: {
                                    slidesPerView: 3,
                                    spaceBetween: 24,
                                    loop: true,
                                },
                                1200: {
                                    slidesPerView: 3,
                                    spaceBetween: 24,
                                    loopAdditionalSlides: 100,
                                    loop: true,
                                },
                            }}
                            content={(vm) => {
                                const path =
                                    EXPERIENCE_PATH +
                                    '/' +
                                    vm?.type?.seo?.slug +
                                    '/' +
                                    (vm?.areaSlug || detail?.seo?.slug) +
                                    '/' +
                                    vm?.seo?.slug

                                return (
                                    <Link
                                        href={path}
                                        key={vm.id}
                                        className="overflow-hidden vstack gap-2">
                                        <div
                                            style={{
                                                width: 'auto',
                                                height: '330px',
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
                                                        vm.thumbnail || '',
                                                    )}
                                                    alt={
                                                        vm?.name || 'Experience'
                                                    }
                                                    fill
                                                    className="object-fit-cover"
                                                />
                                            </WrapImageHoverOverlay>
                                        </div>
                                        <p className="color-555 m-0 font-tt-drugs fs-24 text-uppercase mt-2">
                                            {vm?.name}
                                        </p>
                                        <ExpTagList
                                            tags={vm?.tags}
                                            className="hstack gap-2 flex-wrap"
                                        />
                                    </Link>
                                )
                            }}
                        />
                    </div>
                </div>
            </div>

            <div className="section-space-small bg-neutral-100" id="stay">
                <div className="container">
                    <div className="hstack justify-content-between">
                        <h1 className="text-uppercase fs-48 font-tt-drugs color-555">
                            Stay
                        </h1>
                        {/*<p className="m-0 fs-20 fw-light w-50">*/}
                        {/*    Nusa Lembongan has become one of Bali’s most*/}
                        {/*    sought-after retreat destinations. Just 30 minutes*/}
                        {/*    by fast boat from Bali, the island offers a peaceful*/}
                        {/*    setting for yoga retreats,*/}
                        {/*</p>*/}
                    </div>

                    <BtnLinkBasic
                        href={STAY_PATH}
                        isIconArrow
                        className="text-uppercase border fs-14 border-neutral-400 rounded-pill"
                        style={{
                            padding: '1em 1.5em',
                        }}>
                        All Properties
                    </BtnLinkBasic>

                    <div>
                        <SliderBannerWithTopNav
                            list={detail?.properties || []}
                            breakpoints={{
                                576: {
                                    slidesPerView: 2,
                                    spaceBetween: 20,
                                    loop: true,
                                },
                                992: {
                                    slidesPerView: 3,
                                    spaceBetween: 24,
                                    loop: true,
                                },
                                1200: {
                                    slidesPerView: 3,
                                    spaceBetween: 24,
                                    loopAdditionalSlides: 100,
                                    loop: true,
                                },
                            }}
                            content={(vm) => {
                                const { slug } = vm.seo || {}
                                const listDetail = slug
                                    ? `${STAY_PATH}/` + slugify(slug)
                                    : '#'

                                const fineAmenities = (passName: string) => {
                                    return vm?.fineAmenities
                                        ? vm.fineAmenities.some(
                                              (v) => v.name === passName,
                                          )
                                        : false
                                }

                                return (
                                    <Link
                                        className="w-100 vstack gap-3 text-grey-200 position-relative wp-hover-image overflow-hidden property-card-slider"
                                        key={vm.id}
                                        href={listDetail || '#'}>
                                        <div
                                            style={{
                                                width: 'auto',
                                                height: '445px',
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
                                                        vm.coverPhoto || '',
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
                                        <div>
                                            <p className="m-0 fs-20 text-primary">
                                                {vm.type?.name}
                                            </p>
                                            <p className="color-555 m-0 font-tt-drugs fs-24 text-uppercase mt-2">
                                                {vm?.nickname}
                                            </p>
                                            <p className="m-0 fs-14 text-neutral-400">
                                                {vm.area?.name || '-'}
                                            </p>
                                        </div>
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
                                                    icon={<IconPropertyEat />}
                                                    value="Dine In"
                                                />
                                            ) : null}
                                            {fineAmenities('Pool') ? (
                                                <PropertyAmities
                                                    icon={<IconPropertyPool />}
                                                    value="Pool"
                                                />
                                            ) : null}
                                        </div>
                                        <div className="hstack gap-2 flex-wrap">
                                            {vm?.tags
                                                ?.slice(0, 3)
                                                .map((tag, idx) => (
                                                    <div
                                                        key={idx}
                                                        className="badge fs-14 width-fit-content rounded-pill fw-300 px-3 mb-2"
                                                        style={{
                                                            background:
                                                                'rgba(85, 186, 181, 0.12)',
                                                            color: '#555555',
                                                        }}>
                                                        {tag.name}
                                                    </div>
                                                ))}

                                            {vm?.tags?.length > 3 && (
                                                <div
                                                    className="badge fs-14 width-fit-content rounded-pill fw-300 px-3 mb-2"
                                                    style={{
                                                        background:
                                                            'rgba(85, 186, 181, 0.12)',
                                                        color: '#555555',
                                                    }}>
                                                    +{vm?.tags?.length - 3}
                                                </div>
                                            )}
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
                                )
                            }}
                        />
                    </div>
                </div>
            </div>

            <div className="section-space-small" id="exploreNeighbourhood">
                <div className="container">
                    <h1 className="text-uppercase text-center fs-48 font-tt-drugs color-555">
                        Explore further
                    </h1>

                    <div
                        className={`row mt-70 g-5 ${otherAreas?.length < 4 ? 'justify-content-center' : ''}`}>
                        {otherAreas?.map((vm, idx) => (
                            <div
                                key={vm.id}
                                className="col-md-3"
                                style={{
                                    marginTop:
                                        (idx + 1) % 2 != 0 ? '150px' : '',
                                }}>
                                <Link
                                    href={NEIGHBOURHOOD + vm?.seo?.slug}
                                    style={{
                                        width: 'auto',
                                        height: '588px',
                                    }}
                                    className="overflow-hidden position-relative d-block">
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
                                                vm.featuredImage || '',
                                            )}
                                            alt={vm?.name || 'Experience'}
                                            fill
                                            className="object-fit-cover"
                                        />
                                    </WrapImageHoverOverlay>
                                </Link>
                                <p className="color-555 m-0 font-tt-drugs fs-24 text-uppercase mt-2">
                                    {vm?.name}
                                </p>
                                <div className="m-0 fs-16 fw-light color-555 desc-two-line">
                                    {stripHtml(vm?.description)}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    )
}

export default NeighbourhoodDetail
