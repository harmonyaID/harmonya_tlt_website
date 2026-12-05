import { PropsSectionContent } from '@/type/sectionContent.type'
import TemplatePageBaseLayout from '@/component/layout/TemplatePageBase.layout'
import RenderHtml from '@/component/general/RenderHtml'
import SectionContent from '@/component/general/SectionContent'
import SEOBasicGeneral from '@/component/seo/SEOBasicGeneral'

const InformationGeneralTemplate = async ({ content }: PropsSectionContent) => {
    const { SECTION1 = {}, SECTION2 = {} } = content?.content || {}

    return (
        <TemplatePageBaseLayout
            title={SECTION1?.title || ''}
            backgroundImage={SECTION1.backgroundImage}>
            <SEOBasicGeneral seo={content?.seo || {}} />
            <section className="section-space-small-top">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-md-10 wp-content-blog">
                            {SECTION2 && SECTION2?.content ? (
                                <SectionContent isBorderBottom={false}>
                                    <RenderHtml
                                        className="render-content"
                                        html={SECTION2.content || ''}
                                    />
                                </SectionContent>
                            ) : null}
                        </div>
                    </div>
                </div>
            </section>
        </TemplatePageBaseLayout>
    )
}

export default InformationGeneralTemplate
