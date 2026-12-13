import { getDetailExperience } from '@/service/api/experience.api'
import NavbarLayout from '@/component/layout/Navbar.layout'
import SectionHeroSecondInfo from '@/component/general/SectionHeroSecondInfo'
import FooterNewsLatterStaticLayout from '@/component/layout/FooterNewsLatterStatic.layout'
import FooterLayout from '@/component/layout/Footer.layout'
import Breadcrumb from '@/component/general/Breadcrumb'
import SectionExpDetailInfo from '@/page/experience/SectionExpDetailInfo'
import ExpOtherList from '@/page/experience/container/ExpOtherList'
import SEOBasicGeneral from '@/component/seo/SEOBasicGeneral'

const ExperienceDetailLevel3Template = async ({
    slug,
    allSlug = [],
}: {
    slug: string
    allSlug?: any
}) => {
    const experienceDetail = await getDetailExperience(slug).then(
        (res) => res?.result || {},
    )

    const {
        id,
        name,
        thumbnail,
        area = {},
        type = {},
        seo = {},
    } = experienceDetail || {}

    // "Other Restaurant" hanya untuk type Eat; type lain cukup "Other"
    const isEat =
        String(type?.name || '').toLowerCase() === 'eat' ||
        String(allSlug?.[1] || '').toLowerCase() === 'eat'
    const typeBasePath = '/' + allSlug[0] + '/' + allSlug[1]

    return (
        <>
            <SEOBasicGeneral seo={seo || {}} />
            <NavbarLayout isBgTransparent={false} isStartFix={false} />
            <SectionHeroSecondInfo
                content={{
                    title: name,
                    image: thumbnail,
                }}
            />
            <div className="container">
                <div className="pt-4">
                    <Breadcrumb />
                </div>
            </div>
            <SectionExpDetailInfo content={experienceDetail} />
            <section className="section-space-small-top bg-neutral-100">
                {/* experience lain dari area yang sama, 3 card
                    (dilengkapi dari type yang sama bila kurang) */}
                <ExpOtherList
                    title={isEat ? 'Other Restaurant' : 'Other'}
                    currentId={id || ''}
                    areaId={area?.id || ''}
                    typeId={type?.id || ''}
                    total={3}
                    basePath={typeBasePath + '/' + allSlug[2]}
                    typeBasePath={typeBasePath}
                />
            </section>
            <FooterNewsLatterStaticLayout />
            <FooterLayout />
        </>
    )
}

export default ExperienceDetailLevel3Template
