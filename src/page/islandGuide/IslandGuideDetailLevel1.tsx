'use client'
import NavbarLayout from '@/component/layout/Navbar.layout'
import FooterNewsLatterStaticLayout from '@/component/layout/FooterNewsLatterStatic.layout'
import FooterLayout from '@/component/layout/Footer.layout'
import SectionHeroSecondInfo from '@/component/general/SectionHeroSecondInfo'
import RenderHtml from '@/component/general/RenderHtml'
import useGeneralDataList from '@/hook/useGeneralDataList.hook'
import { getListIslandGuide } from '@/service/api/islandGuide.api'
import LoadingCardListData from '@/component/loading/LoadingCardListData'
import { isEmpty } from 'lodash'
import InfoNotAvailable from '@/component/general/InfoEmpty'
import Pagination from '@/component/general/Pagination'
import { WrapImageHoverOverlay } from '@/component/general/WrapImage'
import { BtnLinkBasic, BtnLinkPrimary } from '@/component/general/Button'
import { imgCardConfig } from '@/config/urlImage.config'
import { usePathname } from 'next/navigation'
import { URL_WHATSAPP } from '@/config/url.config'
import Breadcrumb from '@/component/general/Breadcrumb'
import { IMAGE_EMPTY } from '@/config/asset.config'
import ValidImage from '@/component/general/ValidImage'
import SEOBasicGeneral from '@/component/seo/SEOBasicGeneral'
import { stripHtml } from '@/helper/string.helper'

const IslandGuideDetailLevel1 = ({ detail = {} }: { detail?: any }) => {
    const pathname = usePathname() || '/'

    const { name, featuredImage, description, excerpt = '', id } = detail || {}

    const { list, isLoading, pagination, _handleChangePage } =
        useGeneralDataList({
            configSearch: {
                page: 1,
                islandGuideTypeIds: id,
            },
            urlAPI: getListIslandGuide,
        })

    return (
        <>
            <SEOBasicGeneral seo={detail?.seo || {}} />
            <NavbarLayout isBgTransparent={false} isStartFix={false} />
            <SectionHeroSecondInfo
                content={{
                    title: name,
                    image: featuredImage,
                }}
            />

            <div className="container-fluid px-5 py-3 font-tt-drugs fs-16 fw-light">
                <Breadcrumb />
            </div>

            <section className="section-space-small">
                <div className="container">
                    <div className="row">
                        <div className="col-md-6">
                            {excerpt ? (
                                <RenderHtml
                                    className="wp-font-tt-drugs fs-48 text-uppercase text-grey-200"
                                    html={excerpt}
                                />
                            ) : null}
                        </div>

                        <div className="col-md-6">
                            <RenderHtml
                                className="fs-20 text-grey-400"
                                html={description}
                            />
                        </div>
                    </div>

                    {isLoading ? (
                        <LoadingCardListData />
                    ) : !isEmpty(list) ? (
                        <>
                            <div className="row g-5 pt-5 mb-5">
                                {list.map((vm: any, index: number) => {
                                    const { slug } = vm?.seo || {}

                                    return (
                                        <div key={index} className="col-lg-4">
                                            <div
                                                className="w-100 h-100 vstack gap-3 text-grey-200 wp-hover-image overflow-hidden property-card-slider"
                                                // href={slug ? pathname + '/' + slug : '#'}
                                            >
                                                <WrapImageHoverOverlay
                                                    className="img-h-332px overflow-hidden"
                                                    contentOverlay={
                                                        <div className="h-100 w-100 d-flex justify-content-center align-items-center">
                                                            <BtnLinkBasic
                                                                isIconArrow
                                                                href={
                                                                    slug
                                                                        ? pathname +
                                                                          '/' +
                                                                          slug
                                                                        : '#'
                                                                }
                                                                className="btn-outline-white rounded-pill">
                                                                Explore
                                                            </BtnLinkBasic>
                                                        </div>
                                                    }>
                                                    <ValidImage
                                                        src={imgCardConfig(
                                                            vm?.thumbnail,
                                                        )}
                                                        alt={
                                                            vm.name ||
                                                            'experience'
                                                        }
                                                        fill
                                                        className="object-fit-cover"
                                                        onError={() =>
                                                            IMAGE_EMPTY
                                                        }
                                                    />
                                                </WrapImageHoverOverlay>

                                                <div className="vstack gap-3">
                                                    <p className="fs-20 mb-1 font-tt-drugs text-uppercase desc-two-line">
                                                        {vm.name || ''}
                                                    </p>

                                                    {vm?.description ? (
                                                        <div className="m-0 fs-16 fw-light color-555 desc-two-line">
                                                            {stripHtml(
                                                                vm?.description,
                                                            )}
                                                        </div>
                                                    ) : null}
                                                </div>

                                                <div className="hstack gap-3 mt-auto">
                                                    <BtnLinkPrimary
                                                        isOutline
                                                        className="rounded-pill flex-fill"
                                                        href={
                                                            slug
                                                                ? pathname +
                                                                  '/' +
                                                                  slug
                                                                : '#'
                                                        }>
                                                        MORE DETAILS
                                                    </BtnLinkPrimary>

                                                    {vm.whatsapp ? (
                                                        <BtnLinkPrimary
                                                            target="_blank"
                                                            className="rounded-pill flex-fill"
                                                            href={URL_WHATSAPP(
                                                                vm.whatsapp,
                                                            )}>
                                                            WHATSAPP
                                                        </BtnLinkPrimary>
                                                    ) : null}
                                                </div>
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>

                            <div className="py-4">
                                <Pagination
                                    // @ts-ignore
                                    pagination={pagination}
                                    onPageChange={(passPage) =>
                                        _handleChangePage(passPage)
                                    }
                                />
                            </div>
                        </>
                    ) : (
                        <InfoNotAvailable />
                    )}
                </div>
            </section>

            <FooterNewsLatterStaticLayout />
            <FooterLayout />
        </>
    )
}

export default IslandGuideDetailLevel1
