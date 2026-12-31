import NavbarLayout from '@/component/layout/Navbar.layout'
import FooterLayout from '@/component/layout/Footer.layout'
import NeighbourhoodDetail from '@/page/neighbourhood/NeighbourhoodDetail'
import FooterNewsLatterStaticLayout from '@/component/layout/FooterNewsLatterStatic.layout'
import {
    getDetailExpArea,
    getListExpArea,
    getListExperiences,
} from '@/service/api/experience.api'
import { withAreaSlug } from '@/helper/experienceArea.helper'
import SEOBasicGeneral from '@/component/seo/SEOBasicGeneral'
import SectionHeroHalfScreen from '@/component/general/SectionHeroHalfScreen'

interface PageProps {
    params: Promise<{
        slug: string
    }>
}

const NeigbourhoodPage = async ({ params }: PageProps) => {
    const { slug } = await params

    const [areaDetail, exps, areas] = await Promise.all([
        getDetailExpArea(slug).then((res) => res?.result || {}),
        getListExperiences({ limit: 0 }).then((res) => res?.result || []),
        getListExpArea({ limit: 0 }).then((res) => res?.result || []),
    ])

    const detail = {
        ...areaDetail,
        experienceSection1: withAreaSlug(
            areaDetail?.experienceSection1,
            exps,
            areas,
        ),
        experienceSection2: withAreaSlug(
            areaDetail?.experienceSection2,
            exps,
            areas,
        ),
    }

    const seo = detail?.seo || {}

    return (
        <>
            <SectionHeroHalfScreen
                content={{
                    title: detail?.name,
                    image: detail?.featuredImage,
                }}
            />
            <SEOBasicGeneral seo={seo} />
            <NavbarLayout isBgTransparent />
            <NeighbourhoodDetail detail={detail} />
            <FooterNewsLatterStaticLayout />
            <FooterLayout />
        </>
    )
}

export default NeigbourhoodPage
