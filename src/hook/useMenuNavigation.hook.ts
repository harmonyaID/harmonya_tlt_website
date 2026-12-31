'use client'
import useMenuByHandle from '@/hook/useMenuByHandle.hook'

const OPTIONS = {
    cacheKey: 'menu_navigation',
    cacheDuration: 5 * 60 * 1000, // 5 menit
}

const useMenuNavigation = () => {
    const { items } = useMenuByHandle('main-navigation', OPTIONS)
    return { items }
}

export default useMenuNavigation
