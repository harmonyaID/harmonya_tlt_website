import {
    get,
    post,
    renderCancelToken,
    queryFilter,
} from '@/service/api/@config/configAxios'
import { isSuccess } from '@/helper/base/condition.helper'
import notify from '@/helper/base/notify.helper'

export const _configHeadBody = () => ({
    // Authorization: `Bearer ${getLocalStorage(LS_TOKEN) || ''}`,
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    // web_access_token: getLocalStorage(LS_TOKEN) || '',
    // Token: getLocalStorage(LS_TOKEN) || '',
})

export const _shapeMethodGet = async (
    url: string = '',
    tokenCancel: string = '',
) => {
    // Cancel token hanya untuk browser (membatalkan request lama saat filter
    // diganti). Di server (SSR) daftar token dipakai bersama semua
    // pengunjung, sehingga request pengunjung A dibatalkan oleh pengunjung B
    // -> konten kosong / halaman 404. Jadi di server tidak pernah dibatalkan.
    const isServer = typeof window === 'undefined'
    const others =
        tokenCancel && !isServer ? { ...renderCancelToken(tokenCancel) } : {}

    return get(url, others, _configHeadBody())
        .then((res: any) => {
            if (isSuccess(res.data)) {
                return res.data
            } else {
                return null
            }
        })
        .catch((err: any) => {
            // if (err && err.response && err.response.status === 401) {
            //     manageHandleTokenExpired()
            // } else {
            //     if (isMsgCatch) {
            //         if (isEmpty(tokenCancel) || argCatchMsg(err)) {
            //             //
            //         } else {
            //             //
            //         }
            //     }
            // }
            console.log('error fetch API : ', err)
        })
}

// API CMS tidak bisa dihubungi / error server (bukan "data tidak ada")
export class ApiUnavailableError extends Error {
    constructor(url: string, cause?: any) {
        super('CMS API unavailable: ' + url)
        this.name = 'ApiUnavailableError'
        this.cause = cause
    }
}

// GET untuk konten utama halaman (SSR). Berbeda dari `_shapeMethodGet`, hasil
// "data tidak ada" dan "API gagal" dibedakan:
// - data ada                         -> res.data
// - API menjawab tidak ada (404 dst.) -> null  (halaman memang tidak ada)
// - API mati / error 5xx / timeout    -> throw ApiUnavailableError
//   (halaman error + status 500, bukan halaman 404 / halaman kosong)
// Gangguan sesaat (koneksi putus, 5xx) dicoba ulang sekali. Timeout tidak
// diulang supaya pengunjung tidak menunggu dua kali lebih lama.
export const _shapeMethodGetStrict = async (url: string = '') => {
    for (let attempt = 0; attempt < 2; attempt++) {
        try {
            const res: any = await get(url, {}, _configHeadBody())
            return isSuccess(res.data) ? res.data : null
        } catch (err: any) {
            const status = Number(err?.response?.status) || 0
            // API menjawab dengan jelas (404, 422, ...) -> data tidak ada
            if (status && status < 500 && status !== 408 && status !== 429)
                return null

            const isTimeout = err?.code === 'ECONNABORTED'
            if (attempt === 0 && !isTimeout) {
                await new Promise((resolve) => setTimeout(resolve, 300))
                continue
            }

            console.log('error fetch API (strict) : ', url, err?.message)
            throw new ApiUnavailableError(url, err)
        }
    }
    return null
}

export const _shapeMethodGetSearchStrict = (url: string, search: any = {}) =>
    _shapeMethodGetStrict(url + queryFilter(search))

export const _shapeMethodGetSearch = (
    url: string,
    search: any = {},
    tokenCancel: string = '',
    isMsgSuccess: boolean = true,
) => {
    return _shapeMethodGet(url + queryFilter(search), tokenCancel)
}

export const _shapeMethodPost = (url: string, formRequest: any = {}) => {
    return post(url, formRequest)
        .then((res: any) => {
            // if (isSuccess(res.data)) {
            //     if (isMsgSuccess) {
            //         notifySuccess(res.data.status.message || 'Success')
            //     }
            // } else {
            //     notifyAPIError(res.data.status, true)
            // }

            if (isSuccess(res.data)) {
            }

            return res.data
        })
        .catch((err: any) => {
            // if (err && err.response && err.response.status === 401) {
            //     manageHandleTokenExpired()
            // } else {
            //     if (tokenCancel && argCatchMsg(err)) {
            //         notifyError(err.message)
            //     } else {
            //         //
            //     }
            // }

            if (err.response?.data?.status?.attributes?.length) {
                const message = err.response?.data?.status?.attributes?.[0]?.msg
                notify.error(message)
            }

            console.log('err: ', err.response?.data?.status)
        })
}
