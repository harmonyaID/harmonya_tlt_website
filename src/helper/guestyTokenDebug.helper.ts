// =====================================================================
// DEBUG token Guesty -> localStorage (hanya development / `next dev`)
// Buka DevTools -> Application -> Local Storage -> key LS_TOKEN_GUESTY_DEBUG
//
// Token Guesty punya permission admin, jadi TIDAK disimpan / dikirim
// ke browser saat production.
// =====================================================================

export const LS_TOKEN_GUESTY_DEBUG = 'guesty_token_debug'

// header response proxy /api/v2/guesty yang membawa token (dev saja)
export const HEADER_TOKEN_GUESTY_DEBUG = 'x-guesty-token-debug'

export const IS_GUESTY_TOKEN_DEBUG = process.env.NODE_ENV !== 'production'

// ambil waktu expired (ISO) dari klaim `exp` JWT, '' bila bukan JWT
const getJwtExpIso = (token: string) => {
    try {
        const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
        const exp = Number(JSON.parse(atob(base64)).exp) * 1000
        return exp ? new Date(exp).toISOString() : ''
    } catch {
        return ''
    }
}

// source: 'client' = getToken() browser (quote/payment)
//         'proxy'  = token yang dipakai server proxy /api/v2/guesty (list)
export const saveGuestyTokenDebug = (
    token?: string | null,
    source: 'client' | 'proxy' = 'client',
) => {
    if (!IS_GUESTY_TOKEN_DEBUG || !token) return
    if (typeof window === 'undefined') return

    try {
        window.localStorage.setItem(
            LS_TOKEN_GUESTY_DEBUG,
            JSON.stringify({
                token,
                source,
                expiresAt: getJwtExpIso(token),
                savedAt: new Date().toISOString(),
            }),
        )
    } catch {
        // localStorage penuh / diblokir -> abaikan
    }
}
