'use client'
import useMenuByHandle from '@/hook/useMenuByHandle.hook'

const OPTIONS = {
    cacheKey: 'menu_footer_navigation',
    cacheDuration: 60 * 1000, // 1 menit
}

const byOrder = (a: any, b: any) => (a?.menuOrder ?? 0) - (b?.menuOrder ?? 0)

// Setiap item level 1 = 1 kolom footer, children = link di kolom tersebut
const useMenuFooter = () => {
    const { items, isLoaded } = useMenuByHandle('footer-navigation', OPTIONS)

    const columns = [...items]
        .sort(byOrder)
        .map((column: any) => ({
            id: column?.id,
            title: column?.menuLabel,
            links: (column?.children || [])
                .filter((link: any) => link?.menuLabel && link?.menuUrl)
                .sort(byOrder),
        }))
        .filter((column) => column.links.length > 0)

    return { columns, isLoaded }
}

export default useMenuFooter
