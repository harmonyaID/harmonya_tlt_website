import {
    _shapeMethodGet,
    _shapeMethodGetSearch,
} from '@/service/api/@config/configAPIPublic'
import {
    SrvContentExp,
    SrvContentExpArea,
    SrvContentExpAreaDetail,
    SrvContentExpDetail,
    SrvContentExpType,
    SrvContentExpTypeDetail,
} from '@/service/api/_crm.endPoint'

// `tc` berbeda per pemakai di halaman yang sama -> request tidak saling cancel
export const getListExperiences = (
    formSearch: object,
    tc: string = 'tcSrvContentExp',
) => _shapeMethodGetSearch(SrvContentExp, formSearch, tc)

export const getDetailExperience = async (slug: string) =>
    await _shapeMethodGet(SrvContentExpDetail(slug), 'tcSrvContentExpDetail')

// Type
export const getListExpTypes = (formSearch: object) =>
    _shapeMethodGetSearch(SrvContentExpType, formSearch, 'tcSrvContentExpType')

export const getDetailExpTypes = async (
    slug?: string,
    tc = 'tcSrvContentExpTypeDetail',
) => await _shapeMethodGet(SrvContentExpTypeDetail(slug), tc)

// Area
// `tc` berbeda per pemakai di halaman yang sama -> request tidak saling cancel
export const getListExpArea = (
    formSearch: object,
    tc: string = 'tcSrvContentExpArea',
) => _shapeMethodGetSearch(SrvContentExpArea, formSearch, tc)

export const getDetailExpArea = async (
    slug?: string,
    tc = 'tcSrvContentExpAreaDetail',
) => await _shapeMethodGet(SrvContentExpAreaDetail(slug), tc)
