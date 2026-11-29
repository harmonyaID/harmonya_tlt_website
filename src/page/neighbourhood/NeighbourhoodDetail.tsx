'use client'

import FooterLayout from '@/component/layout/Footer.layout'
import SectionHeroSecondInfo from '@/component/general/SectionHeroSecondInfo'
import ImgDefault from '@/asset/image/default/blog-hero-banner-default.jpg'
import ImgCard from '@/asset/image/default/blog-thumbnail-default.jpg'
import ValidImage from '@/component/general/ValidImage'
import SliderBannerWithTopNav from '@/component/swiperSlide/SliderBannerWithTopNav'
import { imgReelConfig } from '@/config/urlImage.config'

const NeighbourhoodDetail = () => {
    const thingsTodo = [
        {
            id: 1,
            title: 'Things to do',
            description:
                'Explore the vibrant, bustling heart of Nusa Lembongan',
            image: ImgCard,
        },
        {
            id: 2,
            title: 'Things to do',
            description:
                'Explore the vibrant, bustling heart of Nusa Lembongan',
            image: ImgCard,
        },
        {
            id: 3,
            title: 'Things to do',
            description:
                'Explore the vibrant, bustling heart of Nusa Lembongan',
            image: ImgCard,
        },
        {
            id: 4,
            title: 'Things to do',
            description:
                'Explore the vibrant, bustling heart of Nusa Lembongan',
            image: ImgCard,
        },
    ]

    return (
        <>
            <SectionHeroSecondInfo
                content={{
                    title: 'JUNGUTBATU',
                    image: ImgDefault,
                }}
            />
            <div className="section-space-small">
                <div className="container">
                    <div className="row g-5">
                        <div className="col-md-6">
                            <h1 className="font-tt-drugs fs-48 text-uppercase mb-4">
                                the vibrant, bustling heart of Nusa Lembongan
                            </h1>
                            <p className="fs-20 fw-light">
                                Jungutbatu is Nusa Lembongan’s lively,
                                easy-going hub and a great base for families and
                                first-time visitors. Boats arrive directly on
                                the beach, while the village is compact and easy
                                to explore on foot, with restaurants, cafés and
                                shops close by. The main street is lined with
                                restaurants and cafés, with beachfront spots
                                offering a front-row seat to the island’s
                                sunsets.
                            </p>
                            <p className="fs-20 fw-light">
                                Four surf breaks make the area popular with
                                surfers, while accommodation includes family-run
                                guesthouses and private villas with ocean views.
                                Spend an afternoon at the Pontoon by Lago,
                                wander along the beach or simply enjoy having so
                                much within easy reach.
                            </p>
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
                                        src={ImgDefault}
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
                                        src={ImgDefault}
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
                    <ValidImage alt="map" src={ImgDefault} />
                </div>
            </div>

            <div className="section-space-small">
                <div className="container">
                    <div className="w-75">
                        <h1 className="fs-48 font-tt-drugs text-uppercase">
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
                                            width: '400px',
                                            height: '577px',
                                        }}
                                        className="overflow-hidden position-relative">
                                        <ValidImage
                                            src={imgReelConfig(vm.image || '')}
                                            alt={vm?.title || 'Experience'}
                                            fill
                                            className="object-fit-cover"
                                        />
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
        </>
    )
}

export default NeighbourhoodDetail
