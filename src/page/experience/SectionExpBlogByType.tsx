'use client'
import RenderHtml from '@/component/general/RenderHtml'
import { BtnLinkBasic, CodeIconArrow } from '@/component/general/Button'
import LoadingSpinner from '@/component/loading/LoadingSpinner'
import ExpBlogCard from '@/page/experience/component/ExpBlogCard'
import useExpBlogByTypeHook from '@/page/experience/hook/useExpBlogByType.hook'

/**
 * Section "{TYPE} GUIDE" — blog milik experience type (maks. 4).
 */
const SectionExpBlogByType = ({
    typeId = '',
}: {
    typeId?: string | number
}) => {
    const { typeName, blogList, isLoading, isShow, seeMoreHref } =
        useExpBlogByTypeHook({ typeId })

    if (!isShow) return null

    return (
        <section className="section-space-small bg-neutral-100">
            <div className="container">
                <div className="hstack justify-content-between align-items-center gap-3 pb-4">
                    <RenderHtml
                        className="wp-font-tt-drugs text-uppercase text-grey-200"
                        html={
                            '<h3>' +
                            (typeName ? typeName + ' ' : '') +
                            'Guide</h3>'
                        }
                    />

                    <BtnLinkBasic
                        href={seeMoreHref}
                        isOutline
                        className="rounded-pill text-uppercase fs-14 text-grey-400 px-3 flex-shrink-0">
                        <div className="hstack align-items-center gap-1">
                            See More <CodeIconArrow />
                        </div>
                    </BtnLinkBasic>
                </div>

                {isLoading ? (
                    <div className="text-center py-5">
                        <LoadingSpinner />
                    </div>
                ) : (
                    <div className="row gy-5">
                        {blogList.map((vm: any, index: number) => (
                            <div
                                key={vm?.id || index}
                                className="col-lg-3 col-md-6">
                                <ExpBlogCard
                                    vm={vm}
                                    badge={typeName}
                                    variant="small"
                                />
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    )
}

export default SectionExpBlogByType
