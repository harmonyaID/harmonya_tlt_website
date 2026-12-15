'use client'
import useSectionExpListHook from '@/page/experience/hook/useSectionExpList.hook'
import RenderHtml from '@/component/general/RenderHtml'
import ExpLoadingList from '@/page/experience/component/ExpLoadingList'
import ExpCardItem from '@/page/experience/component/ExpCardItem'
import ExpAreaCardItem from '@/page/experience/component/ExpAreaCardItem'
import ExpBlogCard from '@/page/experience/component/ExpBlogCard'
import Pagination, { PaginationData } from '@/component/general/Pagination'
import InfoNotAvailable from '@/component/general/InfoEmpty'
import LoadingSpinner from '@/component/loading/LoadingSpinner'

const SectionExpList = ({
    slug = '',
    detail = {},
}: {
    slug?: string | number
    detail?: any
}) => {
    const {
        pathname,
        isEat,
        typeName,
        isLoading,
        pagination,
        _handleChangePage,
        firstList,
        restList,
        hasList,
        hasRest,
        blogList,
        isLoadingBlog,
        hasBlog,
    } = useSectionExpListHook({ slug, detail })

    const renderGrid = (items: any[]) => (
        <div className="row gy-5">
            {items.map((vm: any, index: number) => (
                <div key={vm?.id || index} className="col-lg-4 col-md-6">
                    {isEat ? (
                        <ExpCardItem vm={vm} pathname={pathname} />
                    ) : (
                        <ExpAreaCardItem vm={vm} pathname={pathname} />
                    )}
                </div>
            ))}
        </div>
    )

    // list area (selain Eat) tampil semua, tanpa pagination
    const renderPagination = () =>
        isEat ? (
            <div className="py-4">
                <Pagination
                    pagination={pagination as PaginationData}
                    onPageChange={(passPage) => _handleChangePage(passPage)}
                />
            </div>
        ) : null

    return (
        <>
            {/* 1 - 9 */}
            <section className="section-space-small-bottom">
                <div className="container">
                    {isEat ? (
                        <RenderHtml
                            className="wp-font-tt-drugs text-uppercase text-grey-200 pb-4"
                            html={'<h3>All Restaurants</h3>'}
                        />
                    ) : null}

                    {isLoading ? (
                        <ExpLoadingList />
                    ) : hasList ? (
                        <>
                            {renderGrid(firstList)}

                            {/* jika tidak ada item 10 - last, pagination tampil di sini */}
                            {!hasRest ? renderPagination() : null}
                        </>
                    ) : (
                        <InfoNotAvailable />
                    )}
                </div>
            </section>

            {/* Blog (OUR PICKS) */}
            {hasBlog ? (
                <section className="section-space-small bg-primary">
                    <div className="container text-white">
                        <RenderHtml
                            className="wp-font-tt-drugs text-uppercase pb-4 text-white"
                            html={'<h3>YOUR PICKS</h3>'}
                        />

                        {isLoadingBlog ? (
                            <div className="text-center py-5">
                                <LoadingSpinner />
                            </div>
                        ) : (
                            <div className="row gx-lg-5 gy-5">
                                {blogList.map((vm: any, index: number) => (
                                    <div
                                        key={vm?.id || index}
                                        className="col-md-6">
                                        {/* kolom kanan turun sedikit (staggered) */}
                                        <div
                                            className={
                                                index % 2 === 1
                                                    ? 'pt-md-5 mt-md-4'
                                                    : ''
                                            }>
                                            <ExpBlogCard
                                                vm={vm}
                                                badge={typeName}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </section>
            ) : null}

            {/* 10 - last */}
            {hasRest ? (
                <section className="section-space-small">
                    <div className="container">
                        {renderGrid(restList)}
                        {renderPagination()}
                    </div>
                </section>
            ) : null}
        </>
    )
}

export default SectionExpList
