import NavbarLayout from '@/component/layout/Navbar.layout'
import FooterLayout from '@/component/layout/Footer.layout'
import NeighbourhoodDetail from '@/page/neighbourhood/NeighbourhoodDetail'
import FooterNewsLatterStaticLayout from '@/component/layout/FooterNewsLatterStatic.layout'

const NeigbourhoodPage = () => {
    return (
        <>
            <NavbarLayout isBgTransparent={false} isStartFix={false} />
            <NeighbourhoodDetail />
            <FooterNewsLatterStaticLayout />
            <FooterLayout />
        </>
    )
}

export default NeigbourhoodPage
