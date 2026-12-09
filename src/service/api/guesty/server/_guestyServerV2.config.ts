// =====================================================================
// GUESTY V2 SERVER — HANYA dipakai di server (Route Handler /api/v2/guesty)
//
// Kenapa lewat server?
// - open-api.guesty.com tidak mengirim header CORS -> request dari browser
//   (preflight OPTIONS) selalu ditolak. Server -> server tidak kena CORS.
// - Token Guesty (permission admin) tidak pernah dikirim ke browser.
//
// JANGAN import file ini dari komponen / hook client.
// =====================================================================

const GUESTY_BASE_URL = 'https://open-api.guesty.com'
const CRM_BASE_API = process.env.NEXT_PUBLIC_CRM_BASE_API
const REFRESH_BUFFER_MS = 5 * 60 * 1000 // anggap expired 5 menit sebelum habis

// credential Guesty (server saja). Disarankan pakai GUESTY_CLIENT_ID /
// GUESTY_CLIENT_SECRET (tanpa NEXT_PUBLIC_), fallback ke nama lama di .env
const GUESTY_CLIENT_ID =
    process.env.GUESTY_CLIENT_ID || process.env.NEXT_PUBLIC_GUESTY_CLIENT_ID
const GUESTY_CLIENT_SECRET =
    process.env.GUESTY_CLIENT_SECRET ||
    process.env.NEXT_PUBLIC_GUESTY_CLIENT_SECRET

type TokenSource = 'be' | 'guesty'
type TokenCache = { token: string; expMs: number; source: TokenSource }

// disimpan di globalThis -> tidak hilang saat hot reload (dev).
// Penting: Guesty membatasi ±5 token baru / 24 jam per client id.
const store: {
    cache: TokenCache | null
    pending: Promise<string> | null
} = ((globalThis as any).__guestyServerTokenStore ??= {
    cache: null,
    pending: null,
})

// ambil waktu expired (ms) dari klaim `exp` JWT
const getJwtExpMs = (token: string) => {
    try {
        const payload = token.split('.')[1]
        const json = Buffer.from(payload, 'base64url').toString()
        return Number(JSON.parse(json).exp) * 1000
    } catch {
        return 0
    }
}

const saveCache = (token: string, source: TokenSource, expiresIn = 0) => {
    // urutan: exp JWT -> expires_in Guesty -> fallback 50 menit
    const expMs =
        getJwtExpMs(token) ||
        (expiresIn ? Date.now() + expiresIn * 1000 : 0) ||
        Date.now() + 50 * 60 * 1000
    store.cache = { token, expMs, source }
    return token
}

// 1. token dari BE (CRM /guesty/token) — sumber utama
const fetchTokenFromBE = async () => {
    const res = await fetch(`${CRM_BASE_API}/guesty/token`, {
        cache: 'no-store',
    })
    const data = await res.json().catch(() => null)
    const token = data?.result?.accessToken

    if (!res.ok || !token) {
        throw new Error(`Gagal mengambil token Guesty dari BE (${res.status})`)
    }

    return saveCache(token, 'be')
}

// 2. token langsung dari Guesty (OAuth2 client_credentials) — cadangan
// Docs: https://open-api-docs.guesty.com/docs/authentication
const fetchTokenFromGuesty = async () => {
    if (!GUESTY_CLIENT_ID || !GUESTY_CLIENT_SECRET) {
        throw new Error('GUESTY_CLIENT_ID / GUESTY_CLIENT_SECRET belum diisi')
    }

    const res = await fetch(`${GUESTY_BASE_URL}/oauth2/token`, {
        method: 'POST',
        cache: 'no-store',
        headers: {
            Accept: 'application/json',
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
            grant_type: 'client_credentials',
            scope: 'open-api',
            client_id: GUESTY_CLIENT_ID,
            client_secret: GUESTY_CLIENT_SECRET,
        }),
    })
    const data = await res.json().catch(() => null)
    const token = data?.access_token

    if (!res.ok || !token) {
        throw new Error(
            `Gagal mengambil token dari Guesty (${res.status}): ` +
                (data?.error_description || data?.error || 'unknown'),
        )
    }

    return saveCache(token, 'guesty', Number(data?.expires_in) || 0)
}

const fetchToken = async () => {
    try {
        return await fetchTokenFromBE()
    } catch (errBE: any) {
        console.warn('[guesty] token BE gagal, coba Guesty:', errBE?.message)
        return fetchTokenFromGuesty()
    }
}

// token server: cache (masih berlaku) -> BE -> Guesty
export const getGuestyServerToken = async (forceRefresh = false) => {
    const { cache } = store
    if (
        !forceRefresh &&
        cache &&
        Date.now() < cache.expMs - REFRESH_BUFFER_MS
    ) {
        return cache.token
    }

    // banyak request bersamaan -> cukup 1 request token
    if (!store.pending) {
        store.pending = fetchToken().finally(() => {
            store.pending = null
        })
    }
    return store.pending
}

// info token di cache (untuk route /api/v2/guesty/token)
export const getGuestyServerTokenInfo = () => store.cache

const getToken = getGuestyServerToken

export type GuestyServerResponse = {
    status: number
    data: any
    // token yang dipakai request ini (route hanya meneruskannya saat dev)
    token?: string
}

// request ke Guesty Open API (endpoint diawali /v1/...)
export const guestyServerRequest = async (
    method: 'GET' | 'POST',
    endpoint: string,
    {
        params,
        body,
        clientToken,
    }: {
        params?: URLSearchParams
        body?: unknown
        // token dari browser (header Authorization), sama dengan yang dipakai transaksi
        clientToken?: string
    } = {},
): Promise<GuestyServerResponse> => {
    const query = params?.toString()
    const url = `${GUESTY_BASE_URL}${endpoint}${query ? `?${query}` : ''}`

    const send = async (token: string) => {
        // jangan pernah kirim "Bearer " kosong
        if (!token?.trim()) throw new Error('Token Guesty kosong')

        return fetch(url, {
            method,
            cache: 'no-store',
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token.trim()}`, // token dinamis
            },
            ...(method === 'POST' && { body: JSON.stringify(body ?? {}) }),
        })
    }

    // 1. token dari browser bila ada, 2. token server (ambil dari BE, auto refresh)
    let token = clientToken?.trim() || (await getToken())
    let res = await send(token)

    // token dicabut / expired lebih cepat -> ambil token baru dari BE, ulangi 1x
    if (res.status === 401) {
        store.cache = null
        // BE gagal memberi token -> teruskan 401 Guesty apa adanya
        // (browser menghapus cookie & ambil token baru di request berikutnya)
        const freshToken = await getToken(true).catch(() => '')
        if (freshToken) {
            token = freshToken
            res = await send(token)
        }
    }

    const text = await res.text()
    let data: any = null
    try {
        data = text ? JSON.parse(text) : null
    } catch {
        data = { message: text }
    }

    return { status: res.status, data, token }
}
