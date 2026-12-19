import SectionHomeHero from '@/page/home/SectionHomeHero'
import NavbarLayout from '@/component/layout/Navbar.layout'
import SectionHomeAbout from '@/page/home/SectionHomeAbout'
import SectionHomeWhyBookUs from '@/page/home/SectionHomeWhyBookUs'
import SectionHomeDedication from '@/page/home/SectionHomeDedication'
import SectionHomeExclusiveStay from '@/page/home/SectionHomeExclusiveStay'
import SectionHomeKeepWithUs from '@/page/home/SectionHomeKeepWithUs'
import SectionHomeLocation from '@/page/home/SectionHomeLocation'
import SectionHomeFAQ from '@/page/home/SectionHomeFAQ'
import FooterLayout from '@/component/layout/Footer.layout'
import FooterNewsLetterLayout from '@/component/layout/FooterNewsLetter.layout'
import SectionHomeBook from '@/page/home/SectionHomeBook'
import {
    getContentHomePageStrict,
    getFAQHomePage,
    getMediaPartner,
} from '@/service/api/contentPage.api'
import SectionHomeLiveTheIslandLife from '@/page/home/SectionHomeLiveTheIslandLife'
import SectionHomeNeighbourhoods from '@/page/home/SectionHomeNeighbourhoods'
import SectionHomePartner from '@/page/home/SectionHomePartner'
import dataMenuNavbarServerside from '@/hook/dataMenuNavbarServerside.hook'
import FooterNewsLatterStatic from '@/component/layout/FooterNewsLatterStatic.layout'
import FooterNewsLatterStaticLayout from '@/component/layout/FooterNewsLatterStatic.layout'
import { getBlogList } from '@/service/api/blog.api'
import { getListOffers } from '@/service/api/offer.api'
import SEOBasicGeneral from '@/component/seo/SEOBasicGeneral'

export const dynamic = 'force-dynamic'

const Home = async () => {
    // API CMS gagal -> error dilempar -> halaman error (src/app/error.tsx),
    // bukan homepage kosong
    const content = await getContentHomePageStrict({ locale: 'en' }).then(
        (res) => res?.result || {},
    )

    const value = content?.value || {}

    const dataFAQs = await getFAQHomePage({
        // locale: 'en',
        typeId: value?.SECTION12?.FAQTypeId
            ? Number(value.SECTION12.FAQTypeId)
            : '',
    }).then((res) => res?.result || {})

    const partners = await getMediaPartner({
        locale: 'en',
        isPublishHomepage: 1,
    }).then((res) => res?.result || {})

    const { menus } = await dataMenuNavbarServerside()

    // SECTION10: blog pilihan CMS (`blogs`). Kurang dari 3 -> dilengkapi
    // dari list blog terbaru (ambil lebih supaya cukup setelah duplikat
    // dibuang)
    const sectionBlogs = Array.isArray(value?.SECTION10?.blogs)
        ? value.SECTION10.blogs
        : []
    const latestBlogs =
        sectionBlogs.length >= 3
            ? []
            : await getBlogList({ page: 1, limit: 6 })
                  .then((res) => res?.result || [])
                  .catch(() => [])

    const offers = await getListOffers({
        page: 0,
        isActive: true,
    }).then((res) => {
        return res?.result || []
    })

    return (
        <>
            <SEOBasicGeneral seo={content?.seo || {}} />
            <NavbarLayout menus={menus} isBgTransparent />
            <SectionHomeHero content={value?.SECTION1 || {}} />
            <SectionHomeAbout content={value?.SECTION2 || {}} />
            <SectionHomeLiveTheIslandLife content={value?.SECTION3 || {}} />
            <SectionHomeNeighbourhoods content={value?.SECTION4 || {}} />
            <SectionHomeBook items={value?.SECTION5 || []} list={offers} />
            <SectionHomeExclusiveStay
                content={value.SECTION6 || {}}
                // sumber property: pilihan CMS di param `properties` SECTION6
                propertys={
                    Array.isArray(value?.SECTION6?.properties)
                        ? value.SECTION6.properties
                        : []
                }
            />
            <SectionHomeWhyBookUs content={value?.SECTION7 || {}} />
            <SectionHomePartner
                content={value?.SECTION8 || {}}
                partners={partners || []}
            />
            <SectionHomeDedication content={value?.SECTION9 || {}} />
            <SectionHomeKeepWithUs
                content={value?.SECTION10 || {}}
                list={latestBlogs}
            />
            <SectionHomeLocation content={value?.SECTION11 || {}} />
            <SectionHomeFAQ content={value?.SECTION12 || {}} list={dataFAQs} />
            {/*<FooterNewsLetterLayout content={value?.SECTION13 || {}} />*/}
            <FooterNewsLatterStaticLayout />
            <FooterLayout />
        </>
    )
}

export default Home
