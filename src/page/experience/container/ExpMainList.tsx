'use client'
import { usePathname } from 'next/navigation'
import useExpListHook from '@/page/experience/hook/useExpList.hook'
import RenderHtml from '@/component/general/RenderHtml'
import ExpLoadingList from '@/page/experience/component/ExpLoadingList'
import { isEmpty } from 'lodash'
import Link from 'next/link'
import { slugify } from '@/helper/slugify.helper'
import { WrapImageHoverOverlay } from '@/component/general/WrapImage'
import { BtnBasic, CodeIconArrow } from '@/component/general/Button'
import Image from 'next/image'
import { imgReelConfig } from '@/config/urlImage.config'
import PropertyVilla01 from '@/asset/image/villa/property-villa-01.png'
import Pagination from '@/component/general/Pagination'
import InfoNotAvailable from '@/component/general/InfoEmpty'
import joinClassNameHelper from '@/helper/joinClassName.helper'
import ValidImage from '@/component/general/ValidImage'
import ExpTagList from '@/page/experience/component/ExpTagList'
import SectionExpBlogByType from '@/page/experience/SectionExpBlogByType'
import SectionExpBrowseLocation from '@/page/experience/SectionExpBrowseLocation'

const ExpMainList = ({
    title = '',
    className = '',
    configSearch = {},
    isOnlyPathname = false,
    typeId = '',
    areaId = '',
}: {
    title?: string
    className?: string
    configSearch?: object
    isOnlyPathname?: boolean
    typeId?: string | number
    areaId?: string | number
}) => {
    const pathname = usePathname() || '/'

    const { list, isLoading, pagination, _handleChangePage } = useExpListHook({
        configSearch,
    })

    return (
        <>
            <section
                className={joinClassNameHelper(
                    'section-space-small-bottom',
                    className,
                )}>
                <div className="container">
                    {/* tanpa title -> judul section tidak dirender */}
                    {title ? (
                        <RenderHtml
                            className="wp-font-tt-drugs text-uppercase text-grey-200 pb-4"
                            html={'<h3>' + title + '</h3>'}
                        />
                    ) : null}

                    {isLoading && areaId ? (
                        <ExpLoadingList />
                    ) : !isEmpty(list) && areaId ? (
                        <>
                            <div className="row gy-5">
                                {list.map((vm: any, index: number) => {
                                    const { slug } = vm?.seo || {}
                                    const { name } = vm?.area || {}

                                    const href = isOnlyPathname
                                        ? pathname + '/' + slug
                                        : slug && name
                                          ? pathname +
                                            '/' +
                                            slugify(name) +
                                            '/' +
                                            slug
                                          : slug
                                            ? pathname + '/' + slug
                                            : '#'

                                    return (
                                        <div
                                            key={index}
                                            className="col-lg-4 col-md-6">
                                            <Link
                                                className="w-100 vstack gap-3 text-grey-200 wp-hover-image overflow-hidden property-card-slider"
                                                href={href}>
                                                <WrapImageHoverOverlay
                                                    className="img-h-332px overflow-hidden"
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
                                                            vm?.thumbnail ||
                                                                PropertyVilla01,
                                                        )}
                                                        alt={
                                                            vm.name ||
                                                            'experience'
                                                        }
                                                        fill
                                                        className="object-fit-cover"
                                                    />
                                                </WrapImageHoverOverlay>

                                                <div className="">
                                                    <p className="fs-24 mb-1 font-tt-drugs text-uppercase desc-two-line">
                                                        {vm.name || ''}
                                                    </p>
                                                </div>
                                                {/* tag: maksimal 3 + "N+",
                                                    sama seperti card lain */}
                                                <ExpTagList tags={vm?.tags} />
                                            </Link>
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

            {/*Section Blog by Area TypeId*/}
            <SectionExpBlogByType typeId={typeId} />

            {/*Section BROWSE LOCATIONS*/}
            <SectionExpBrowseLocation typeId={typeId} areaId={areaId} />
        </>
    )
}

export default ExpMainList
