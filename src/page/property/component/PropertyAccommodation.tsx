import Link from 'next/link'
import ValidImage from '@/component/general/ValidImage'
import PropertyAmities from '@/page/property/component/PropertyAmities'
import IconPropertyBad from '@/component/icon/IconPropertyBad'
import IconPropertyGuest from '@/component/icon/IconPropertyGuest'
import { imgReelConfig } from '@/config/urlImage.config'
import joinClassNameHelper from '@/helper/joinClassName.helper'
import { slugify } from '@/helper/slugify.helper'
import { PropertyAccommodationItem } from '@/page/property/hook/usePropertyAccommodation'

const formatPrice = (price?: number | null, currency?: string | null) => {
    if (price === null || price === undefined || !(Number(price) > 0)) return ''
    try {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: currency || 'AUD',
            // angka bulat tanpa ".00" supaya harga panjang tetap muat
            ...(Number.isInteger(Number(price))
                ? { minimumFractionDigits: 0, maximumFractionDigits: 0 }
                : {}),
        }).format(Number(price))
    } catch {
        return String(price)
    }
}

// harga lebih panjang dari ini (mis. "IDR 12,500,000") -> font lebih kecil
const LONG_PRICE_LENGTH = 10

const PropertyAccommodation = ({
    list = [],
    isLoading = false,
    onSelect,
}: {
    list?: PropertyAccommodationItem[]
    isLoading?: boolean
    // diisi -> klik accommodation memilih property di form booking
    // (bukan pindah ke halaman detail)
    onSelect?: (item: PropertyAccommodationItem) => void
}) => {
    if (isLoading)
        return <p className="text-grey-100 pt-3 mb-0">Loading accommodation…</p>

    return (
        <div className="vstack gap-3 pt-3">
            {list.map((item) => {
                const price = formatPrice(item.price, item.currency)
                const href = item.slug
                    ? '/property-result/' + slugify(item.slug)
                    : '#'

                return (
                    <Link
                        key={item.id}
                        href={href}
                        onClick={
                            onSelect
                                ? (e) => {
                                      e.preventDefault()
                                      onSelect(item)
                                  }
                                : undefined
                        }
                        className="d-block text-grey-200 text-decoration-none border border-neutral-200 rounded-4 p-3">
                        <div className="row g-3 align-items-center">
                            <div className="col-md-5">
                                <div className="position-relative w-100 ratio ratio-4x3 overflow-hidden rounded-3">
                                    <ValidImage
                                        src={item.coverPhoto}
                                        fallbackSrc={imgReelConfig()}
                                        alt={item.nickname || 'Accommodation'}
                                        fill
                                        className="object-fit-cover"
                                    />
                                </div>
                            </div>

                            <div className="col-md-7">
                                <div className="row g-3">
                                    <div className="col-xl">
                                        <p className="fs-20 text-uppercase font-tt-drugs mb-3">
                                            {item.nickname}
                                        </p>

                                        <div className="vstack gap-2 mb-3 fs-14">
                                            {item.bedrooms ? (
                                                <PropertyAmities
                                                    icon={<IconPropertyBad />}
                                                    value={`${item.bedrooms} Bedrooms`}
                                                />
                                            ) : null}
                                            {item.guests ? (
                                                <PropertyAmities
                                                    icon={<IconPropertyGuest />}
                                                    value={`${item.guests} Guests`}
                                                />
                                            ) : null}
                                        </div>

                                        {/*<div className="hstack gap-2 flex-wrap">*/}
                                        {/*    /!* maksimal 3 tag, sisanya "N+" *!/*/}
                                        {/*    {item.tags.slice(0, 3).map((tag) => (*/}
                                        {/*        <span*/}
                                        {/*            key={tag}*/}
                                        {/*            className="border border-grey-200 px-2 fs-12">*/}
                                        {/*            {tag}*/}
                                        {/*        </span>*/}
                                        {/*    ))}*/}
                                        {/*    {item.tags.length > 3 ? (*/}
                                        {/*        <span*/}
                                        {/*            title={item.tags*/}
                                        {/*                .slice(3)*/}
                                        {/*                .join(', ')}*/}
                                        {/*            className="border border-grey-200 px-2 fs-12">*/}
                                        {/*            {item.tags.length - 3}+*/}
                                        {/*        </span>*/}
                                        {/*    ) : null}*/}
                                        {/*</div>*/}
                                    </div>

                                    {price ? (
                                        <div className="col-xl-auto text-xl-end">
                                            <p className="fs-12 mb-1">
                                                Starting From
                                            </p>
                                            <p
                                                className={joinClassNameHelper(
                                                    'font-tt-drugs mb-1 text-nowrap',
                                                    price.length >
                                                        LONG_PRICE_LENGTH
                                                        ? 'fs-24'
                                                        : 'fs-32',
                                                )}>
                                                {price}
                                            </p>
                                            <p className="fs-12 text-grey-100 mb-0">
                                                Additional Charge May Apply
                                            </p>
                                        </div>
                                    ) : null}
                                </div>
                            </div>
                        </div>
                    </Link>
                )
            })}
        </div>
    )
}

export default PropertyAccommodation
