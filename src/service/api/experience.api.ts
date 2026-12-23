import {
    _shapeMethodGet,
    _shapeMethodGetSearch,
} from '@/service/api/@config/configAPIPublic'
import { queryFilter } from '@/service/api/@config/configAxios'
import {
    SrvContentExp,
    SrvContentExpArea,
    SrvContentExpAreaDetail,
    SrvContentExpDetail,
    SrvContentExpType,
    SrvContentExpTypeDetail,
} from '@/service/api/_crm.endPoint'

// value array dikirim sebagai array query: { experienceTypeIds: [2, 3] }
// -> experienceTypeIds[]=2&experienceTypeIds[]=3 (array kosong tidak dikirim)
const toArrayQuery = (formSearch: any = {}) => {
    const plain: any = {}
    const arrays: string[] = []

    Object.keys(formSearch || {}).forEach((key) => {
        const value = formSearch[key]
        if (!Array.isArray(value)) {
            plain[key] = value
            return
        }
        value
            .filter((item) => item !== '' && item !== null && item !== undefined)
            .forEach((item) =>
                arrays.push(`${key}[]=${encodeURIComponent(String(item))}`),
            )
    })

    const query = queryFilter(plain)
    if (!arrays.length) return query
    return query + (query ? '&' : '?') + arrays.join('&')
}

// `tc` berbeda per pemakai di halaman yang sama -> request tidak saling cancel
export const getListExperiences = (
    formSearch: object,
    tc: string = 'tcSrvContentExp',
) => _shapeMethodGet(SrvContentExp + toArrayQuery(formSearch), tc)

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
