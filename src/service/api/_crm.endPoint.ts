const baseApi = process.env.NEXT_PUBLIC_CRM_BASE_API

export const SrvContentHomePage = baseApi + '/homepages'

// Page
export const SrvContentPage = baseApi + '/pages'
export const SrvContentPageDetail = (slug: string) =>
    baseApi + '/pages' + '/' + slug

// Blog
export const SrvContentBlog = baseApi + '/blogs'

export const SrvContentBlogDetail = (slug?: string) =>
    SrvContentBlog + '/' + slug

export const SrvContentBlogCategory = baseApi + '/blog-categories'

export const SrvContentBlogTag = baseApi + '/blog-tags'

// Menus
export const SrvMenus = baseApi + '/menus'

// Partner
export const SrvPartners = baseApi + '/media-partners'

// FAQ
export const SrvFaq = baseApi + '/faqs'

// Property
export const SrvContentPropertyHomePage = baseApi + '/properties'

export const SrvContentPropertyDetail = (slug?: string) =>
    baseApi + '/properties/' + slug

export const SrvContentPropertyReview = () => baseApi + '/properties/reviews'

// Property -> Attribute
export const SrvPropertyType = baseApi + '/property-types'

export const SrvPropertyTag = baseApi + '/property-tags'

export const SrvPropertyAmenities = baseApi + '/amenities'

// Property -> Form
export const SrvPropertyContact = baseApi + '/property-contact-forms'

export const SrvPropertyInquiry = baseApi + '/property-inquiry-forms'

// Property Variant
export const SrvContentPropertyVariant = baseApi + '/property-variants'

export const SrvContentPropertyVariantDetail = (slug?: string) =>
    baseApi + '/property-variants/' + slug

export const SrvContentPropertyVariantReview = (propertyVariantId) =>
    baseApi + '/properties/reviews/' + propertyVariantId

// Offers
export const SrvContentOfferPage = baseApi + '/offers'

export const SrvContentOfferDetail = (slug: string) =>
    SrvContentOfferPage + '/' + slug

// Experience
export const SrvContentExp = baseApi + '/experiences'

export const SrvContentExpDetail = (slug: string) => SrvContentExp + '/' + slug

// Experience -> Type
export const SrvContentExpType = baseApi + '/experience-types'

export const SrvContentExpTypeDetail = (slug?: string) =>
    SrvContentExpType + '/' + slug

// Experience -> Area
export const SrvContentExpArea = baseApi + '/experience-areas'

export const SrvContentExpAreaDetail = (slug?: string) =>
    SrvContentExpArea + '/' + slug

// Island Guide
export const SrvContentIslandGuide = baseApi + '/island-guides'

export const SrvContentIslandGuideDetail = (slug?: string) =>
    SrvContentIslandGuide + '/' + slug

// Island Guide -> Type
export const SrvContentIslandGuideType = baseApi + '/island-guide-types'

export const SrvContentIslandGuideTypeDetail = (slug?: string) =>
    baseApi + '/island-guide-types/' + slug

// Contact US
export const SrvContactForm = baseApi + '/website-contact-forms'

export const SrvContactType = baseApi + '/components/contact-form-types'

// Boat
export const SrvBoat = baseApi + '/boats'

export const SrvBoatDetail = (id) => baseApi + '/boats/' + id

export const SrvBoatContactForm = baseApi + '/boat-contact-forms'

// Team
export const SrvTeam = baseApi + '/teams'

// Web info
export const SrvWebInfo = baseApi + '/website-information'

// Menu
export const SrvMenuNavigation = baseApi + '/menus/main-navigation'

// Visitor
export const SrvTrackVisitor = baseApi + '/track-visitor'

// Property Management Form
export const SrvPropertyManagementForm = baseApi + '/property-management-forms'
