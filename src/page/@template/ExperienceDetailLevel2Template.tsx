import { redirect } from 'next/navigation'
import NavbarLayout from '@/component/layout/Navbar.layout'
import Breadcrumb from '@/component/general/Breadcrumb'
import FooterNewsLatterStaticLayout from '@/component/layout/FooterNewsLatterStatic.layout'
import FooterLayout from '@/component/layout/Footer.layout'
import SectionHeroSecondSmall from '@/component/general/SectionHeroSecondSmall'
import { getDetailExpArea } from '@/service/api/experience.api'
import ExpMainList from '@/page/experience/container/ExpMainList'
import SEOBasicGeneral from '@/component/seo/SEOBasicGeneral'

const ExperienceDetailLevel2Template = async ({
    slug,
    allSlug = [],
}: {
    slug: string
    allSlug?: any
}) => {
    const areaDetail = await getDetailExpArea(slug, 'tcGetDetailExpArea').then(
        (res) => res?.result || {},
    )

    const { name, banner, id, type, featuredImage, seo = {} } = areaDetail || {}

    // area Eat (Jungutbatu, dst.) hanya berisi restaurant, area Play/Wellness
    // hanya aktivitas. Dibuka lewat type yang salah, mis.
    // /experience/play/jungutbatu -> kembali ke /experience/play
    const isEatArea = String(type?.name || '').toLowerCase() === 'eat'
    const isEatUrl = String(allSlug?.[1] || '').toLowerCase() === 'eat'

    if (id && type?.id && isEatArea !== isEatUrl) {
        redirect(`/${allSlug[0]}/${allSlug[1]}`)
    }

    // judul section hanya untuk type Eat (dari type area, atau slug type di
    // URL /experience/eat/<area>); type lain tanpa judul
    const isEat = isEatArea || isEatUrl

    return (
        <>
            <SEOBasicGeneral seo={seo || {}} />
            <NavbarLayout isBgTransparent={false} isStartFix={false} />
            <SectionHeroSecondSmall
                content={{
                    title: name,
                    image: featuredImage,
                }}
            />

            <div className="container">
                <div className="pt-4">
                    <Breadcrumb />
                </div>
            </div>

            <ExpMainList
                title={isEat ? 'All Restaurants' : ''}
                className="pt-5"
                configSearch={{
                    typeId: type?.id || '',
                    areaId: id,
                    experienceTypeIds: type?.id ? [type?.id] : [],
                    experienceAreaIds: id ? [id] : [],
                }}
                typeId={type?.id || ''}
                areaId={id || ''}
                isOnlyPathname
            />

            <FooterNewsLatterStaticLayout />
            <FooterLayout />
        </>
    )
}

export default ExperienceDetailLevel2Template
