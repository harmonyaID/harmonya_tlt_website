import { pushToDataLayer } from '@/helper/gtm.helper'
import {
    GTM_GUESTY_PREFIX_PROPERTY,
    GTM_GUESTY_PREFIX_PROPERTY_VARIANT,
} from '@/config/gtm.config'

// Event GTM tahapan booking Guesty. Hanya mengirim ke dataLayer, tidak
// menyentuh alur Guesty. Data diri tamu (nama, email, telepon, kartu) tidak
// pernah dikirim.
//   event = property.guesty.<action>.<slug>
//        / property.variant.guesty.<action>.<slug>
export const pushGuestyBookingEvent = (
    action: string,
    {
        slug = '',
        isPropertyVariant = true,
        property = {},
        booking = {},
        ...extra
    }: {
        slug?: string
        // true = property variant, false = property (listing milik property)
        isPropertyVariant?: boolean
        property?: { guestyId?: string; name?: string }
        booking?: Record<string, any>
        [key: string]: any
    } = {},
) => {
    try {
        pushToDataLayer({
            event:
                (isPropertyVariant
                    ? GTM_GUESTY_PREFIX_PROPERTY_VARIANT
                    : GTM_GUESTY_PREFIX_PROPERTY) +
                action +
                '.' +
                slug,
            property: {
                guestyId: property.guestyId || '',
                name: property.name || '',
                slug,
            },
            booking,
            ...extra,
        })
    } catch {
        // tracking tidak boleh mengganggu proses booking
    }
}
