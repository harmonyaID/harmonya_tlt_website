import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import {
    buildRedirectRules,
    findRedirect,
    type RedirectRule,
} from '@/helper/redirection.helper'

// ---------------------------------------------------------------------
// Redirect dari CMS (menu Redirections): dijalankan di server sebelum
// halaman dirender, jadi browser & Google menerima status 301 asli.
// - sumber : GET {NEXT_PUBLIC_CRM_BASE_API}/redirections?page=0 (semua data)
// - daftar disimpan di memori server selama CACHE_TTL, lalu diperbarui di
//   belakang layar -> request tidak menunggu API (kecuali request pertama)
// - API gagal / lambat -> pakai daftar terakhir; situs tetap berjalan normal
// ---------------------------------------------------------------------

const API_URL = (process.env.NEXT_PUBLIC_CRM_BASE_API || '') + '/redirections'
const CACHE_TTL = 60 * 1000 // perubahan di CMS berlaku paling lama 1 menit
const FETCH_TIMEOUT = 3000

let rules: RedirectRule[] = []
let loadedAt = 0
let inflight: Promise<void> | null = null

const refresh = () => {
    if (!inflight) {
        inflight = fetch(API_URL + '?page=0', {
            cache: 'no-store',
            headers: { Accept: 'application/json' },
            signal: AbortSignal.timeout(FETCH_TIMEOUT),
        })
            .then((res) => (res.ok ? res.json() : null))
            .then((data) => {
                if (Array.isArray(data?.result))
                    rules = buildRedirectRules(data.result)
            })
            .catch(() => {
                // biarkan daftar lama
            })
            .finally(() => {
                // gagal pun ditandai, supaya tidak mencoba di setiap request
                loadedAt = Date.now()
                inflight = null
            })
    }
    return inflight
}

const getRules = async () => {
    if (!loadedAt) await refresh()
    else if (Date.now() - loadedAt > CACHE_TTL) void refresh()
    return rules
}

export async function proxy(request: NextRequest) {
    if (request.method !== 'GET' && request.method !== 'HEAD')
        return NextResponse.next()

    const list = await getRules()
    if (!list.length) return NextResponse.next()

    const found = findRedirect(
        list,
        request.nextUrl,
        request.headers.get('host') || request.nextUrl.host,
    )
    return found
        ? NextResponse.redirect(found.url, found.status)
        : NextResponse.next()
}

export const config = {
    // hanya halaman: lewati API, file internal Next, proxy Guesty, dan file
    // statis (apa pun yang punya ekstensi)
    matcher: ['/((?!api/|_next/|guesty-open-api/|.*\\.[\\w]+$).*)'],
}
