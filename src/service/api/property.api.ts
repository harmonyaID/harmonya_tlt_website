import {
    _shapeMethodGet,
    _shapeMethodGetSearch,
    _shapeMethodPost,
} from '@/service/api/@config/configAPIPublic'
import {
    SrvContentPropertyDetail,
    SrvContentPropertyHomePage,
    SrvContentPropertyReview,
    SrvPropertyAmenities,
    SrvPropertyContact,
    SrvPropertyInquiry,
    SrvPropertyManagementForm,
    SrvPropertyTag,
    SrvPropertyType,
} from '@/service/api/_crm.endPoint'

export const getPropertyHomePage = () =>
    _shapeMethodGetSearch(
        SrvContentPropertyHomePage,
        {
            page: 1,
            limit: 10,
            isPublished: true,
        },
        'tcSrvContentPropertyHomePage',
    )

export const getCategoryProperty = () => {}

export const getPropertyList = (formSearch: object) =>
    _shapeMethodGetSearch(
        SrvContentPropertyHomePage,
        formSearch,
        'tcGetPropertyList',
    )

export const getPropertyDetail = async (
    slug,
    tc = 'SrvContentPropertyDetail',
) => await _shapeMethodGet(SrvContentPropertyDetail(slug), tc)

export const getPropertyType = async (tc: string = 'tcGetPropertyType') =>
    await _shapeMethodGetSearch(SrvPropertyType, { limit: 0 }, tc)

export const getPropertyTag = async (tc: string = 'tcGetPropertyTag') =>
    await _shapeMethodGetSearch(SrvPropertyTag, { limit: 0 }, tc)

export const getPropertyAmenities = async (
    tc: string = 'tcSrvPropertyAmenities',
) => await _shapeMethodGetSearch(SrvPropertyAmenities, { limit: 0 }, tc)

export const getPropertyReview = async (
    propertyId,
    tc = 'tcSrvContentPropertyReview',
) =>
    await _shapeMethodGetSearch(
        SrvContentPropertyReview(),
        { limit: 0, propertyId },
        tc,
    )

export const createPropertyInquiryForm = async (form: any) =>
    await _shapeMethodPost(SrvPropertyInquiry, form)

export const createPropertyContactForm = async (form: any) =>
    await _shapeMethodPost(SrvPropertyContact, form)

export const createPropertyManagementForm = async (form: any) =>
    await _shapeMethodPost(SrvPropertyManagementForm, form)
