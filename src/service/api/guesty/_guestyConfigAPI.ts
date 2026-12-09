// V3 — token disimpan di cookie (key: COOKIE_TOKEN_GUESTY), fetch hanya saat expired
import axios from 'axios'
import { COOKIE_TOKEN_GUESTY } from '@/config/cacheClient.config'
import { saveGuestyTokenDebug } from '@/helper/guestyTokenDebug.helper'

const BASE_API_CRM = process.env.NEXT_PUBLIC_CRM_BASE_API
const BASE_URL = 'https://open-api.guesty.com'
const REFRESH_BUFFER_MS = 5 * 60 * 1000 // anggap expired 5 menit sebelum habis

let pending = null // mencegah banyak request token berjalan bersamaan

// ambil waktu expired (ms) dari klaim `exp` JWT
const getJwtExpMs = (token) => {
    try {
        const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
        const json =
            typeof atob === 'function'
                ? atob(base64)
                : Buffer.from(base64, 'base64').toString()
        return Number(JSON.parse(json).exp) * 1000
    } catch {
        return 0
    }
}

const readCookie = () => {
    if (typeof document === 'undefined') return null
    const match = document.cookie
        .split('; ')
        .find((c) => c.startsWith(`${COOKIE_TOKEN_GUESTY}=`))
    return match
        ? decodeURIComponent(match.split('=').slice(1).join('='))
        : null
}

const writeCookie = (token, expMs) => {
    if (typeof document === 'undefined') return
    const secure = location.protocol === 'https:' ? '; Secure' : ''
    document.cookie =
        `${COOKIE_TOKEN_GUESTY}=${encodeURIComponent(token)}` +
        `; Expires=${new Date(expMs).toUTCString()}; Path=/; SameSite=Lax${secure}`
}

export const clearCookie = () => {
    if (typeof document === 'undefined') return
    document.cookie = `${COOKIE_TOKEN_GUESTY}=; Max-Age=0; Path=/`
}

// token selalu dari backend (CRM /guesty/token), tidak ada token di kode
// fallback 50 menit bila token bukan JWT (sama seperti versi server)
const getTokenExpMs = (token) =>
    getJwtExpMs(token) || Date.now() + 50 * 60 * 1000

const isValid = (token) =>
    !!token && Date.now() < getTokenExpMs(token) - REFRESH_BUFFER_MS

const saveToken = (token) => writeCookie(token, getTokenExpMs(token))

// ambil accessToken dari url (response bentuk { result: { accessToken } })
const requestToken = async (url) => {
    const { data } = await axios.get(url)
    const accessToken = data?.result?.accessToken

    if (!accessToken) {
        throw new Error('accessToken Guesty tidak ada di response')
    }
    return accessToken
}

// 1. BE (CRM /guesty/token) — sumber utama
// 2. gagal -> Next.js /api/v2/guesty/token (server ambil langsung dari Guesty)
const fetchToken = async () => {
    const accessToken = await requestToken(
        `${BASE_API_CRM}/guesty/token`,
    ).catch((errBE) => {
        if (typeof window === 'undefined') throw errBE
        console.warn('[guesty] token BE gagal, coba /api/v2/guesty/token')
        return requestToken('/api/v2/guesty/token')
    })

    saveToken(accessToken)
    // debug (dev saja): token bisa dilihat di localStorage
    saveGuestyTokenDebug(accessToken, 'client')
    return accessToken
}

// dipakai juga oleh _guestyPaymentConfigAPI (pay.guesty.com)
export const getToken = () => {
    const cached = readCookie()
    if (isValid(cached)) {
        saveGuestyTokenDebug(cached, 'client')
        return Promise.resolve(cached)
    }

    // expired / tidak ada -> ambil yang terbaru (hanya sekali)
    if (!pending) {
        pending = fetchToken().finally(() => {
            pending = null
        })
    }
    return pending
}

const guestyApi = axios.create({ baseURL: `${BASE_URL}` })

// token otomatis dipasang di setiap request
guestyApi.interceptors.request.use(async (config) => {
    config.headers.Authorization = `Bearer ${await getToken()}`
    return config
})

// token ditolak (mis. dicabut) -> hapus cookie agar request berikutnya ambil baru
guestyApi.interceptors.response.use(undefined, (error) => {
    if (error?.response?.status === 401) clearCookie()
    return Promise.reject(error)
})

export const guestyGet = (endpoint, params = null) =>
    guestyApi.get(endpoint, params ? { params } : {})

export const guestyPost = (endpoint, body) => guestyApi.post(endpoint, body)
