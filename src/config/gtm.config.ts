export const GTM_PAGE_VIEW = 'page.view'

// Boat
export const GTM_BOAT_VIEW = 'boat.view.'
export const GTM_BOAT_BEGIN_BOOKING = 'boat.begin.booking.'
export const GTM_BOAT_BOOKED = 'boat.booked.'

// Property Bookeasy
export const GTM_PROPERTY_BOOKEASY_VIEW = 'property.bookeasy.view.'
export const GTM_PROPERTY_BOOKEASY_BEGIN_BOOKING =
    'property.bookeasy.begin.booking.'
export const GTM_PROPERTY_BOOKEASY_BOOKED = 'property.bookeasy.booked.'

// Property Guesty
export const GTM_PROPERTY_GUESTY_VIEW = 'property.guesty.view.'
export const GTM_PROPERTY_GUESTY_BEGIN_BOOKING =
    'property.guesty.begin.booking.'
export const GTM_PROPERTY_GUESTY_BOOKED = 'property.guesty.booked.'

export const GTM_PROPERTY_VARIENAT_GUESTY_VIEW = 'property.variant.guesty.view.'
export const GTM_PROPERTY_VARIENAT_GUESTY_BEGIN_BOOKING =
    'property.variant.guesty.begin.booking.'
export const GTM_PROPERTY_VARIENAT_GUESTY_BOOKED =
    'property.variant.guesty.booked.'

// Tahapan booking Guesty (setelah prefix property di atas, sebelum slug):
//   property.guesty.<action>.<slug> / property.variant.guesty.<action>.<slug>
// urutan funnel: begin.booking -> check.availability -> available /
// unavailable -> book.now -> payment.view -> payment.submit ->
// payment.failed (bila gagal) -> booked
export const GTM_GUESTY_PREFIX_PROPERTY = 'property.guesty.'
export const GTM_GUESTY_PREFIX_PROPERTY_VARIANT = 'property.variant.guesty.'
export const GTM_GUESTY_ACTION_CHECK_AVAILABILITY = 'check.availability'
export const GTM_GUESTY_ACTION_AVAILABLE = 'available'
export const GTM_GUESTY_ACTION_UNAVAILABLE = 'unavailable'
export const GTM_GUESTY_ACTION_BOOK_NOW = 'book.now'
export const GTM_GUESTY_ACTION_PAYMENT_VIEW = 'payment.view'
export const GTM_GUESTY_ACTION_PAYMENT_SUBMIT = 'payment.submit'
export const GTM_GUESTY_ACTION_PAYMENT_FAILED = 'payment.failed'

// Property Inquiry (form INQUIRY di detail property / property variant)
// key event = prefix + slug property, mis. `property.inquiry.sent.villa-utopia`
export const GTM_PROPERTY_INQUIRY_SENT = 'property.inquiry.sent.'
export const GTM_PROPERTY_VARIENAT_INQUIRY_SENT =
    'property.variant.inquiry.sent.'

// Contact Form
export const GTM_CONTACT_FORM_VIEW = 'contact.form.view'
export const GTM_CONTACT_FORM_BEGIN_CONTACT = 'contact.form.begin.contact'
export const GTM_CONTACT_FORM_CONTACTED = 'contact.form.contacted'

// Newsletter Form (footer)
export const GTM_NEWSLETTER_FORM_BEGIN_SUBSCRIBE =
    'newsletter.form.begin.subscribe'
export const GTM_NEWSLETTER_FORM_SUBSCRIBED = 'newsletter.form.subscribed'

// Property management Form
export const GTM_PROPERTY_MANAGEMENT_VIEW = 'property.management.view.'
export const GTM_PROPERTY_MANAGEMENT_BEGIN = 'property.management.begin.'
export const GTM_PROPERTY_MANAGEMENT_SUBMIT = 'property.management.submit.'
