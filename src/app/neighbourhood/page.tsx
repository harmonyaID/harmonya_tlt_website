import NavbarLayout from '@/component/layout/Navbar.layout'
import FooterLayout from '@/component/layout/Footer.layout'
import NeighbourhoodDetail from '@/page/neighbourhood/NeighbourhoodDetail'

const NeigbourhoodPage = () => {
    return (
        <>
            <NavbarLayout isBgTransparent={false} isStartFix={false} />
            <NeighbourhoodDetail />
            <FooterLayout />
        </>
    )
}

export default NeigbourhoodPage
