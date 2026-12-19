import {
    _shapeMethodGet,
    _shapeMethodGetSearch,
    _shapeMethodGetSearchStrict,
    _shapeMethodGetStrict,
    _shapeMethodPost,
} from '@/service/api/@config/configAPIPublic'
import {
    SrvContentHomePage,
    SrvContentPageDetail,
    SrvFaq,
    SrvMenus,
    SrvPartners,
    SrvTrackVisitor,
} from '@/service/api/_crm.endPoint'

// Start Global Feature
export const getMenusNavbar = (formSearch = {}, tc: string = 'tcSrvMenus') =>
    _shapeMethodGetSearch(SrvMenus, formSearch, tc)

export const getDetailMenusNavbar = (
    handle?: string,
    tc: string = 'tcSrvMenus',
) => _shapeMethodGet(SrvMenus + '/' + handle, tc)
// End Global Feature

export const getContentHomePage = async (formSearch = {}) =>
    await _shapeMethodGetSearch(
        SrvContentHomePage,
        formSearch,
        'tcSrvContentHomePage',
    )

// Versi SSR untuk konten utama halaman: null = halaman tidak ada,
// throw ApiUnavailableError = API gagal (lihat _shapeMethodGetStrict)
export const getContentHomePageStrict = (formSearch = {}) =>
    _shapeMethodGetSearchStrict(SrvContentHomePage, formSearch)

export const getPageDetailStrict = (slug = '') =>
    _shapeMethodGetStrict(SrvContentPageDetail(slug))

export const getPageDetail = async (slug = '', tc = 'tcSrvContentHomePage') =>
    await _shapeMethodGet(SrvContentPageDetail(slug), tc)

export const getMediaPartner = (formSearch = {}) =>
    _shapeMethodGetSearch(SrvPartners, formSearch, 'tcSrvContentHomePage')

export const getFAQHomePage = (
    formSearch = {},
    tc: string = 'tcSrvFaqHomaPage',
) =>
    _shapeMethodGetSearch(
        SrvFaq,
        // formSearch,
        {
            ...formSearch,
            // typeId: 1,
            page: 1,
            limit: 10,
        },
        tc,
    )

export const getFAQList = (formSearch = {}, tc: string = 'tcSrvFaq') =>
    _shapeMethodGetSearch(SrvFaq, formSearch, tc)

export const trackVisitor = (
    contentType: 'blog' | 'property',
    contentId: number,
) =>
    _shapeMethodPost(SrvTrackVisitor, {
        contentType: contentType,
        contentId: contentId,
    })
