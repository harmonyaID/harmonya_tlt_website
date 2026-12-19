// Redirect (301, dst.) yang diatur dari CMS: GET {CRM}/redirections?page=0
// Dipakai `src/proxy.ts`. Fungsi di file ini murni (tanpa fetch), supaya
// aturan pencocokannya mudah diuji.

export type CmsRedirection = {
    id?: number | string
    name?: string
    sourceUrl?: string
    targetUrl?: string
    statusCode?: number
    isActive?: boolean
}

export type RedirectRule = {
    // host sumber (tanpa `www.`), '' = berlaku untuk host mana pun
    host: string
    path: string // huruf kecil, tanpa `/` di akhir
    search: string // '' = query request diabaikan saat mencocokkan
    target: string
    status: number
}

const ALLOWED_STATUS = [301, 302, 307, 308]

const cleanHost = (host: string) =>
    host
        .toLowerCase()
        .replace(/^www\./, '')
        .replace(/:\d+$/, '')

// `/Stay/` -> `/stay`, `/` tetap `/`
export const cleanPath = (path: string) => {
    let value = path || '/'
    try {
        value = decodeURI(value)
    } catch {}
    value = value.toLowerCase().replace(/\/+$/, '')
    return value || '/'
}

// sourceUrl boleh URL lengkap (`https://domain.com/old`) atau path (`/old`)
export const buildRedirectRules = (items: CmsRedirection[]): RedirectRule[] =>
    (Array.isArray(items) ? items : [])
        .filter((item) => item?.isActive && item.sourceUrl && item.targetUrl)
        .map((item) => {
            const source = String(item.sourceUrl).trim()
            const isAbsolute = /^https?:\/\//i.test(source)
            try {
                const url = new URL(
                    isAbsolute
                        ? source
                        : 'http://x' +
                              (source.startsWith('/') ? '' : '/') +
                              source,
                )
                return {
                    host: isAbsolute ? cleanHost(url.host) : '',
                    path: cleanPath(url.pathname),
                    search: url.search,
                    target: String(item.targetUrl).trim(),
                    status: ALLOWED_STATUS.includes(Number(item.statusCode))
                        ? Number(item.statusCode)
                        : 301,
                }
            } catch {
                return null
            }
        })
        .filter((rule): rule is RedirectRule => !!rule)

// URL tujuan untuk request ini, atau null bila tidak ada aturan yang cocok
export const findRedirect = (
    rules: RedirectRule[],
    requestUrl: URL,
    requestHost = requestUrl.host,
): { url: string; status: number } | null => {
    const host = cleanHost(requestHost)
    const path = cleanPath(requestUrl.pathname)

    const rule = rules.find(
        (r) =>
            r.path === path &&
            // sumber berupa URL lengkap -> hanya untuk domain itu sendiri
            (!r.host || r.host === host) &&
            (!r.search || r.search === requestUrl.search),
    )
    if (!rule) return null

    let target: URL
    try {
        target = new URL(rule.target, requestUrl)
    } catch {
        return null
    }

    // query asli ikut dibawa bila tujuan tidak punya query sendiri
    if (!target.search && !rule.search) target.search = requestUrl.search

    // tujuan = halaman yang sedang dibuka -> jangan redirect (loop)
    if (
        cleanHost(target.host) === host &&
        cleanPath(target.pathname) === path &&
        target.search === requestUrl.search
    )
        return null

    return { url: target.toString(), status: rule.status }
}
