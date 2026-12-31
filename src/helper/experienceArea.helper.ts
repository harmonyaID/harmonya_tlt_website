/**
 * Response detail property / detail area belum membawa `area` di tiap
 * experience -> dilengkapi `areaSlug` (slug area aslinya) untuk URL
 * /experience/{type}/{area}/{slug}
 * - `exps`  : semua experience (GET /experiences?limit=0)
 * - `areas` : semua area (GET /experience-areas?limit=0)
 * contoh: "utopia-catamaran" -> "ocean-adventure"
 */
export const withAreaSlug = (items: any, exps: any[], areas: any[]) =>
    (Array.isArray(items) ? items : []).map((vm: any) => {
        const areaId = exps.find((e) => String(e?.id) === String(vm?.id))?.area
            ?.id
        const area = areaId
            ? areas.find((a) => String(a?.id) === String(areaId))
            : null

        return { ...vm, areaSlug: area?.seo?.slug || '' }
    })
