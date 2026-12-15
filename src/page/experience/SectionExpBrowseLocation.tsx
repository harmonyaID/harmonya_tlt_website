'use client'
import Link from 'next/link'
import RenderHtml from '@/component/general/RenderHtml'
import LoadingSpinner from '@/component/loading/LoadingSpinner'
import ValidImage from '@/component/general/ValidImage'
import { imgReelConfig } from '@/config/urlImage.config'
import useExpBrowseLocationHook from '@/page/experience/hook/useExpBrowseLocation.hook'

const SectionExpBrowseLocation = ({
    typeId = '',
    areaId = '',
}: {
    typeId?: string | number
    areaId?: string | number
}) => {
    const { locations, isLoading, isShow, getHref } = useExpBrowseLocationHook({
        typeId,
        areaId,
    })

    if (!isShow) return null

    return (
        <section className="section-space-small">
            <div className="container">
                <RenderHtml
                    className="wp-font-tt-drugs text-uppercase text-grey-200 text-center pb-5"
                    html={'<h3>Browse Locations</h3>'}
                />

                {isLoading ? (
                    <div className="text-center py-5">
                        <LoadingSpinner />
                    </div>
                ) : (
                    // card mulai dari kiri (tidak di-center)
                    <div className="row gy-4">
                        {locations.map((vm: any, index: number) => (
                            <div
                                key={vm?.id || index}
                                className="col-lg-4 col-md-6">
                                <Link href={getHref(vm)}>
                                    <div className="exp-area-card-img exp-browse-location-img wp-hover-image">
                                        <ValidImage
                                            src={imgReelConfig(
                                                vm?.featuredImage,
                                            )}
                                            alt={vm?.name || 'Area'}
                                            fill
                                            className="object-fit-cover"
                                        />
                                        <div className="overlay-area hstack justify-content-center align-items-center px-4">
                                            <p className="font-tt-drugs mb-0 fs-32 text-white text-center text-uppercase fw-light lh-sm">
                                                {vm?.name}
                                            </p>
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    )
}

export default SectionExpBrowseLocation
