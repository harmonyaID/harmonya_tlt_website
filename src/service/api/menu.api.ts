import { _shapeMethodGet } from '@/service/api/@config/configAPIPublic'
import { SrvMenus } from '@/service/api/_crm.endPoint'

// handle: 'main-navigation' (navbar), 'footer-navigation' (footer), dst.
// Token cancel unik per handle supaya request navbar & footer tidak saling batal
export const getMenuByHandle = (handle: string, tc = `tcSrvMenu-${handle}`) =>
    _shapeMethodGet(SrvMenus + '/' + handle, tc)
