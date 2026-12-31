import NavbarLayout from '@/component/layout/Navbar.layout'
import FooterNewsLatterStaticLayout from '@/component/layout/FooterNewsLatterStatic.layout'
import FooterLayout from '@/component/layout/Footer.layout'
import { getPropertyDetail } from '@/service/api/property.api'
import {
    getListExpArea,
    getListExperiences,
} from '@/service/api/experience.api'
import { withAreaSlug } from '@/helper/experienceArea.helper'
import PropertyDetail from '@/page/property/PropertyDetail'
import SEOBasicGeneral from '@/component/seo/SEOBasicGeneral'

const PropertyDetailTemplate = async ({
    slug,
    allSlug,
}: {
    slug: string
    allSlug?: any
}) => {
    const [property, exps, areas] = await Promise.all([
        getPropertyDetail(slug, 'tcGetPropertyDetail').then(
            (res) => res?.result || {},
        ),
        getListExperiences({ limit: 0 }).then((res) => res?.result || []),
        getListExpArea({ limit: 0 }).then((res) => res?.result || []),
    ])

    // link "Things to Explore" sudah lengkap sejak HTML pertama
    const dataProperty = {
        ...property,
        experiences: withAreaSlug(property?.experiences, exps, areas),
    }

    const seo = dataProperty?.seo || {}

    return (
        <>
            <SEOBasicGeneral seo={seo} />
            <NavbarLayout isStartFix={false} />
            <PropertyDetail detail={dataProperty} allSlug={allSlug} />
            <FooterNewsLatterStaticLayout />
            <FooterLayout />
        </>
    )
}

export default PropertyDetailTemplate
