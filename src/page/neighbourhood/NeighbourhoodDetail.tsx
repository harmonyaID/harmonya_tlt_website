'use client'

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

const thingsTodo = [
    {
        id: 1,
        title: 'Things to do',
        description: 'Explore the vibrant, bustling heart of Nusa Lembongan',
        image: ImgCard,
    },
    {
        id: 2,
        title: 'Things to do',
        description: 'Explore the vibrant, bustling heart of Nusa Lembongan',
        image: ImgCard,
    },
    {
        id: 3,
        title: 'Things to do',
        description: 'Explore the vibrant, bustling heart of Nusa Lembongan',
        image: ImgCard,
    },
    {
        id: 4,
        title: 'Things to do',
        description: 'Explore the vibrant, bustling heart of Nusa Lembongan',
        image: ImgCard,
    },
]

const placeWeLove = [
    {
        id: 1,
        image: ImgCard,
        title: '3 monkeys beach club',
        tags: ['Night Club', 'Delivery', 'Wellness'],
    },
    {
        id: 2,
        image: ImgCard,
        title: '3 monkeys beach club',
        tags: ['Night Club', 'Delivery', 'Wellness'],
    },
    {
        id: 3,
        image: ImgCard,
        title: '3 monkeys beach club',
        tags: ['Night Club', 'Delivery', 'Wellness'],
    },
]

const exploreFurther = [
    {
        id: 1,
        image: ImgCard,
        title: 'MUSHROOM & \n' + 'SANDY BAY',
        description:
            "Sheltered bay with calm waters, easy access to Dream Beach and Devil's Tear.",
    },
    {
        id: 2,
        image: ImgCard,
        title: 'MUSHROOM & \n' + 'SANDY BAY',
        description:
            "Sheltered bay with calm waters, easy access to Dream Beach and Devil's Tear.",
    },
    {
        id: 3,
        image: ImgCard,
        title: 'MUSHROOM & \n' + 'SANDY BAY',
        description:
            "Sheltered bay with calm waters, easy access to Dream Beach and Devil's Tear.",
    },
]

const properties = [
    {
        id: 1,
        image: ImgCard,
        category: 'Villa',
        title: 'Villa tanjung',
        tags: ['Night Club', 'Delivery', 'Wellness'],
        location: 'Jungutbatu',
        icons: ['6', '10', 'Dine In', 'Pool'],
    },
    {
        id: 2,
        image: ImgCard,
        category: 'Villa',
        title: 'Villa tanjung',
        tags: ['Night Club', 'Delivery', 'Wellness'],
        location: 'Jungutbatu',
        icons: ['6', '10', 'Dine In', 'Pool'],
    },
    {
        id: 3,
        image: ImgCard,
        category: 'Villa',
        title: 'Villa tanjung',
        tags: ['Night Club', 'Delivery', 'Wellness'],
        location: 'Jungutbatu',
        icons: ['6', '10', 'Dine In', 'Pool'],
    },
]

const exploreFurthers = [
    {
        id: 1,
        image: ImgCard,
        title: 'MUSHROOM & SANDY BAY',
        description:
            "Sheltered bay with calm waters, easy access to Dream Beach and Devil's Tear.",
    },
    {
        id: 2,
        image: ImgCard,
        title: 'MUSHROOM & SANDY BAY',
        description:
            "Sheltered bay with calm waters, easy access to Dream Beach and Devil's Tear.",
    },
    {
        id: 3,
        image: ImgCard,
        title: 'MUSHROOM & SANDY BAY',
        description:
            "Sheltered bay with calm waters, easy access to Dream Beach and Devil's Tear.",
    },
]

const NeighbourhoodDetail = ({ detail }: { detail: any }) => {
    // console.log(detail)
    return (
        <>
            <SectionHeroSecondInfo
                content={{
                    title: detail?.name,
                    image: detail?.banner,
                }}
            />
            <div className="section-space-small">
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
                                            className="m-0 fs-20 color-555 border-bottom py-4"
                                            key={idx}>
                                            <span className="fw-medium text-nowrap">
                                                {info.name}:
                                            </span>
                                            <RenderHtml html={info.value} />
                                        </div>
                                    ),
                                )}
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="position-relative">
                                <div
                                    className="overflow-hidden position-relative"
                                    style={{
                                        maxWidth: '520px',
                                        height: '583px',
                                    }}>
                                    <ValidImage
                                        alt=""
                                        src={detail?.featuredImage}
                                        fill
                                        className="object-fit-cover"
                                    />
                                </div>
                                <div
                                    className="overflow-hidden position-absolute"
                                    style={{
                                        width: '383px',
                                        height: '261px',
                                        right: '0',
                                        bottom: '-100px',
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
            </div>

            <div className="section-space-small mt-70">
                <div
                    style={{ height: '620px', width: 'auto' }}
                    className="position-relative">
                    <ValidImage alt="map" src={detail?.mapImage} fill />
                </div>
            </div>

            <div className="section-space-small">
                <div className="container">
                    <div className="w-75">
                        <h1 className="fs-48 font-tt-drugs text-uppercase color-555">
                            Things to See & Do
                        </h1>

                        <p className="fs-20 fw-light">
                            Nusa Lembongan has become one of Bali’s most
                            sought-after retreat destinations. Just 30 minutes
                            by fast boat from Bali, the island offers a peaceful
                            setting for yoga retreats,
                        </p>
                    </div>

                    <div>
                        <SliderBannerWithTopNav
                            list={thingsTodo}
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
                            content={(vm) => (
                                <div
                                    key={vm.id}
                                    className="overflow-hidden vstack gap-2">
                                    <div
                                        style={{
                                            width: 'auto',
                                            height: '577px',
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
                                                    vm.image || '',
                                                )}
                                                alt={vm?.title || 'Experience'}
                                                fill
                                                className="object-fit-cover"
                                            />
                                        </WrapImageHoverOverlay>
                                    </div>
                                    <p className="color-555 m-0 font-tt-drugs fs-24 text-uppercase mt-2">
                                        {vm?.title}
                                    </p>
                                    <p className="m-0 fs-16 fw-light color-555">
                                        {vm?.description}
                                    </p>
                                </div>
                            )}
                        />
                    </div>
                </div>
            </div>

            <div className="section-space-small">
                <div className="container">
                    <div className="hstack justify-content-between">
                        <h1 className="text-uppercase fs-48 font-tt-drugs color-555">
                            Places we love
                        </h1>
                        <p className="m-0 fs-20 fw-light w-50">
                            Nusa Lembongan has become one of Bali’s most
                            sought-after retreat destinations. Just 30 minutes
                            by fast boat from Bali, the island offers a peaceful
                            setting for yoga retreats,
                        </p>
                    </div>

                    <BtnLinkBasic
                        isIconArrow
                        className="text-uppercase border fs-14 border-neutral-400 rounded-pill"
                        style={{
                            padding: '1em 1.5em',
                        }}>
                        All Restaurant
                    </BtnLinkBasic>

                    <div>
                        <SliderBannerWithTopNav
                            list={placeWeLove}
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
                            content={(vm) => (
                                <div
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
                                                    vm.image || '',
                                                )}
                                                alt={vm?.title || 'Experience'}
                                                fill
                                                className="object-fit-cover"
                                            />
                                        </WrapImageHoverOverlay>
                                    </div>
                                    <p className="color-555 m-0 font-tt-drugs fs-24 text-uppercase mt-2">
                                        {vm?.title}
                                    </p>
                                    <div className="hstack gap-3">
                                        {vm?.tags?.map((tag, idx) => (
                                            <div
                                                key={idx}
                                                className="badge fs-14 width-fit-content rounded-pill fw-300 px-3 mb-2"
                                                style={{
                                                    background: '#EBF7F6',
                                                    border: '1px solid #98C9C9',
                                                    color: '#555555',
                                                }}>
                                                {tag}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        />
                    </div>
                </div>
            </div>

            <div className="section-space-small bg-neutral-100">
                <div className="container">
                    <div className="hstack justify-content-between">
                        <h1 className="text-uppercase fs-48 font-tt-drugs color-555">
                            Stay
                        </h1>
                        <p className="m-0 fs-20 fw-light w-50">
                            Nusa Lembongan has become one of Bali’s most
                            sought-after retreat destinations. Just 30 minutes
                            by fast boat from Bali, the island offers a peaceful
                            setting for yoga retreats,
                        </p>
                    </div>

                    <BtnLinkBasic
                        isIconArrow
                        className="text-uppercase border fs-14 border-neutral-400 rounded-pill"
                        style={{
                            padding: '1em 1.5em',
                        }}>
                        All Properties
                    </BtnLinkBasic>

                    <div>
                        <SliderBannerWithTopNav
                            list={properties}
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
                            content={(vm) => (
                                <div
                                    key={vm.id}
                                    className="overflow-hidden vstack gap-3">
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
                                                    vm.image || '',
                                                )}
                                                alt={vm?.title || 'Experience'}
                                                fill
                                                className="object-fit-cover"
                                            />
                                        </WrapImageHoverOverlay>
                                    </div>
                                    <div>
                                        <p className="m-0 fs-20 text-primary">
                                            {vm.category}
                                        </p>
                                        <p className="color-555 m-0 font-tt-drugs fs-24 text-uppercase mt-2">
                                            {vm?.title}
                                        </p>
                                        <p className="m-0 fs-14 text-neutral-400">
                                            {vm.location}
                                        </p>
                                    </div>
                                    <div className="hstack gap-3">
                                        {vm?.icons?.map((icon, idx) => (
                                            <div
                                                key={idx}
                                                className="hstack gap-2 fs-18 justify-content-center align-items-center">
                                                <IconGuest />
                                                {icon}
                                            </div>
                                        ))}
                                    </div>
                                    <div className="hstack gap-3">
                                        {vm?.tags?.map((tag, idx) => (
                                            <div
                                                key={idx}
                                                className="badge fs-14 width-fit-content rounded-pill fw-300 px-3 mb-2"
                                                style={{
                                                    background:
                                                        'rgba(85, 186, 181, 0.12)',
                                                    color: '#555555',
                                                }}>
                                                {tag}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        />
                    </div>
                </div>
            </div>

            <div className="section-space-small">
                <div className="container">
                    <h1 className="text-uppercase text-center fs-48 font-tt-drugs color-555">
                        Explore further
                    </h1>

                    <div className="row mt-70 g-5">
                        {exploreFurthers?.map((vm, idx) => (
                            <div
                                key={vm.id}
                                className="col-md-4"
                                style={{
                                    marginTop:
                                        (idx + 1) % 2 != 0 ? '150px' : '',
                                }}>
                                <div
                                    style={{
                                        width: 'auto',
                                        height: '588px',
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
                                            src={imgReelConfig(vm.image || '')}
                                            alt={vm?.title || 'Experience'}
                                            fill
                                            className="object-fit-cover"
                                        />
                                    </WrapImageHoverOverlay>
                                </div>
                                <p className="color-555 m-0 font-tt-drugs fs-24 text-uppercase mt-2">
                                    {vm?.title}
                                </p>
                                <p className="m-0 fs-16 fw-light color-555">
                                    {vm?.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    )
}

export default NeighbourhoodDetail
