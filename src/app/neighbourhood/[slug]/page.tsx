import NavbarLayout from '@/component/layout/Navbar.layout'
import FooterLayout from '@/component/layout/Footer.layout'
import NeighbourhoodDetail from '@/page/neighbourhood/NeighbourhoodDetail'
import FooterNewsLatterStaticLayout from '@/component/layout/FooterNewsLatterStatic.layout'
import { getDetailExpArea } from '@/service/api/experience.api'
import SEOBasicGeneral from '@/component/seo/SEOBasicGeneral'

interface PageProps {
    params: Promise<{
        slug: string
    }>
}

const NeigbourhoodPage = async ({ params }: PageProps) => {
    const { slug } = await params

    const detail = await getDetailExpArea(slug).then((res) => {
        return res?.result || {}
    })

    const seo = detail?.seo || {}

    return (
        <>
            <SEOBasicGeneral seo={seo} />
            <NavbarLayout isBgTransparent={false} isStartFix={false} />
            <NeighbourhoodDetail detail={detail} />
            <FooterNewsLatterStaticLayout />
            <FooterLayout />
        </>
    )
}

export default NeigbourhoodPage
