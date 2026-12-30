'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import type { Swiper as SwiperType } from 'swiper'
import { BtnBasic, CodeIconArrow } from '@/component/general/Button'
import { imgReelConfig } from '@/config/urlImage.config'
import { WrapImageHoverOverlay } from '@/component/general/WrapImage'
import canonicalURLHelper from '@/helper/canonicalURL.helper'
import { slugify } from '@/helper/slugify.helper'
import SwipeSlideBanner from '@/component/swiperSlide/SwipeSlideBanner'
import ValidImage from '@/component/general/ValidImage'
import IconArrowLeft from '@/component/icon/IconArrowLeft'
import IconArrowRight from '@/component/icon/IconArrowRight'
import {
    getListExpArea,
    getListExperiences,
    getListExpTypes,
} from '@/service/api/experience.api'

// Swiper loop butuh slide >= ceil(slidesPerView) + 1 (3.5 -> 5);
// kalau kurang -> "Swiper Loop Warning" & slider macet, jadi pakai rewind
const MIN_LOOP_SLIDES = 5

type ExpRouteData = {
    // id experience -> id area (response property belum membawa `area`)
    expArea: Record<string, string>
    // id area -> seo.slug area ("MUSHROOM &  SANDY BAY" -> "mushroom-and-sandy-bay")
    areaSlug: Record<string, string>
    // id type -> seo.slug type (cadangan bila `type.seo` tidak ada)
    typeSlug: Record<string, string>
}

const EMPTY_ROUTE_DATA: ExpRouteData = {
    expArea: {},
    areaSlug: {},
    typeSlug: {},
}

// diambil sekali (3 request kecil) lalu dipakai ulang antar halaman
let routeDataCache: Promise<ExpRouteData> | null = null
const loadRouteData = () => {
    if (!routeDataCache) {
        routeDataCache = Promise.all([
            getListExperiences({ limit: 0 }, 'tcThingsToExploreExp'),
            getListExpArea({ limit: 0 }, 'tcThingsToExploreArea'),
            getListExpTypes({ limit: 50, page: 1 }),
        ])
            .then(([exps, areas, types]: any[]) => {
                const data: ExpRouteData = {
                    expArea: {},
                    areaSlug: {},
                    typeSlug: {},
                }
                ;(exps?.result || []).forEach((e: any) => {
                    if (e?.id && e?.area?.id)
                        data.expArea[String(e.id)] = String(e.area.id)
                })
                ;(areas?.result || []).forEach((a: any) => {
                    if (a?.id && a?.seo?.slug)
                        data.areaSlug[String(a.id)] = a.seo.slug
                })
                ;(types?.result || []).forEach((t: any) => {
                    if (t?.id && t?.seo?.slug)
                        data.typeSlug[String(t.id)] = t.seo.slug
                })
                return data
            })
            .catch(() => {
                routeDataCache = null
                return EMPTY_ROUTE_DATA
            })
    }
    return routeDataCache
}

// URL detail experience:
// 1. seo.canonicalUrl bila ada
// 2. susun: /experience/{type}/{area}/{slug}
//    contoh: /experience/play/padel/jungle-padel-lembongan
const experienceHref = (vm: any, route: ExpRouteData) => {
    const { slug = '', canonicalUrl = '' } = vm?.seo || {}
    if (canonicalUrl) return canonicalURLHelper(canonicalUrl)
    if (!slug) return '#'

    const typeSlug =
        vm?.type?.seo?.slug ||
        route.typeSlug[String(vm?.type?.id)] ||
        slugify(vm?.type?.name || '')

    const areaId = vm?.area?.id || route.expArea[String(vm?.id)]
    const areaSlug =
        vm?.area?.seo?.slug ||
        (areaId ? route.areaSlug[String(areaId)] : '') ||
        slugify(vm?.area?.name || '')

    return ['/experience', typeSlug, areaSlug, slug].filter(Boolean).join('/')
}

/**
 * Things to Explore: experience yang dipilih untuk property ini
 * (`experiences` dari response detail property). Kosong -> tidak tampil.
 */
const PropertyThingsToExplore = ({
    experiences = [],
}: {
    experiences?: any[]
}) => {
    const swiperRef = useRef<SwiperType | null>(null)

    const list = (Array.isArray(experiences) ? experiences : []).filter(
        (vm) => vm && vm.isActive !== false,
    )
    const hasList = list.length > 0

    const [routeData, setRouteData] = useState<ExpRouteData>(EMPTY_ROUTE_DATA)

    useEffect(() => {
        if (!hasList) return
        let isActive = true
        loadRouteData().then((data) => {
            if (isActive) setRouteData(data)
        })
        return () => {
            isActive = false
        }
    }, [hasList])

    return (
        <>
            {hasList ? (
                <section className="section-space-small bg-neutral-100">
                    <div className="container">
                        {/* judul + tombol geser sejajar */}
                        <div className="hstack justify-content-between align-items-center gap-3 mb-4">
                            <p className="fs-40 text-grey-200 font-tt-drugs fs-48 fw-400 mb-0">
                                THINGS TO EXPLORE
                            </p>

                            {list.length > 1 ? (
                                <div className="hstack gap-3 flex-shrink-0">
                                    <button
                                        type="button"
                                        aria-label="Previous"
                                        onClick={() =>
                                            swiperRef.current?.slidePrev()
                                        }
                                        className="box-40 p-0 bg-transparent border-gray-200 border rounded-circle d-flex justify-content-center align-items-center text-grey-200">
                                        <IconArrowLeft />
                                    </button>
                                    <button
                                        type="button"
                                        aria-label="Next"
                                        onClick={() =>
                                            swiperRef.current?.slideNext()
                                        }
                                        className="box-40 p-0 bg-transparent border-gray-200 border rounded-circle d-flex justify-content-center align-items-center text-grey-200">
                                        <IconArrowRight />
                                    </button>
                                </div>
                            ) : null}
                        </div>

                        <SwipeSlideBanner
                            items={list}
                            isNavigation={false}
                            swiperConfig={
                                list.length >= MIN_LOOP_SLIDES
                                    ? { loop: true }
                                    : { rewind: true }
                            }
                            passUseRef={swiperRef}
                            breakpoints={{
                                576: { slidesPerView: 2, spaceBetween: 20 },
                                992: { slidesPerView: 3, spaceBetween: 24 },
                                1200: { slidesPerView: 3.5, spaceBetween: 24 },
                            }}
                            contentElement={(dataElement: any) => {
                                return (
                                    <>
                                        <Link
                                            className="w-100 vstack gap-3 text-grey-200 wp-hover-image overflow-hidden property-card-slider"
                                            href={experienceHref(
                                                dataElement,
                                                routeData,
                                            )}>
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
                                                    src={imgReelConfig(
                                                        dataElement?.thumbnail,
                                                    )}
                                                    alt={
                                                        dataElement.name ||
                                                        'Things to explore'
                                                    }
                                                    fill
                                                    className="object-fit-cover"
                                                />
                                            </WrapImageHoverOverlay>

                                            <div className="">
                                                <div className="hstack gap-3 flex-wrap mb-3 text-grey-200">
                                                    <p className="fs-20 mb-0 font-tt-drugs">
                                                        {dataElement.name}
                                                    </p>
                                                </div>
                                            </div>
                                        </Link>
                                    </>
                                )
                            }}
                        />
                    </div>
                </section>
            ) : null}
        </>
    )
}

export default PropertyThingsToExplore
