import FormWrap from '@/component/wrapping/Form.wrap'
import { WrapFormContext } from '@/context/Form.Context'
import FormDateRangeCalendar from '@/component/form/FormDateRangeCalendar'
import { BtnPrimary } from '@/component/general/Button'
import { ReactNode, useEffect, useId, useMemo, useRef } from 'react'
import {
    buildAvailabilityRules,
    expandBookedDates,
} from '@/helper/availabilityRule.helper'
import FormInput from '@/component/form/FormInput'
import usePropertyVariantBooking, {
    BookingVariantOption,
    BookingVariantSelect,
} from '@/page/propertyVariant/hook/usePropertyVariantBooking.hook'
import FormSelectOption from '@/component/form/FormSelectOption'
import useGuestyBookedDates from '@/page/propertyVariant/hook/useGuestyBookedDates.hook'
import { formatMoney } from '@/helper/guestyBooking.helper'
import BookingPayInfo from '@/page/payment/component/BookingPayInfo'

const LabelForm = ({ children }: { children?: ReactNode }) => (
    <p className="fs-14 text-neutral-500 mb-2 font-tt-drugs text-uppercase fw-500">
        {children}
    </p>
)

const toNumber = (v: any) => (Number(v) > 0 ? Number(v) : null)

const PropertyVariantBooking = ({
    propertyVariant = {},
    variants,
    isLoadingVariants = false,
    selectVariant = null,
}: {
    propertyVariant?: any
    // diisi di property detail: daftar variant (accommodation) yang bisa dibooking
    variants?: BookingVariantOption[]
    isLoadingVariants?: boolean
    // klik accommodation di property detail -> pilih property + buka kalender
    selectVariant?: BookingVariantSelect | null
}) => {
    const wrapRef = useRef<HTMLDivElement>(null)
    const dateId = 'booking-date-' + useId()

    const {
        formRequest,
        variantId,
        listingId,
        isSelectVariant,
        listingName,
        guestLimit,
        booking,
        error,
        isLoading,
        _handleChange,
        _handleSubmit,
        _handleBookNow,
    } = usePropertyVariantBooking(
        propertyVariant?.guestyId || '',
        propertyVariant?.nickname || '',
        {
            variants,
            selectVariant,
            // halaman property (dengan pilihan variant): event GTM memakai
            // variant yang dipilih, bukan `propertyVariant` (property induk)
            propertyVariant: variants ? undefined : propertyVariant,
            maxGuests:
                toNumber(propertyVariant?.accommodates) ??
                toNumber(propertyVariant?.occupancy),
        },
    )

    // tanggal yang sudah dibooking untuk property yang sedang dipilih
    const { bookedDates, datePrices, isDateLoaded, fetchBookedDates } =
        useGuestyBookedDates(listingId)

    // aturan yang sama dengan kalender Availability (setting `availability`
    // CMS): advance notice, booking window, preparation time, hari check-in,
    // min / max malam
    const availabilityRules = useMemo(
        () => buildAvailabilityRules(propertyVariant?.availability),
        [propertyVariant?.availability],
    )
    const unavailableDates = useMemo(
        () => expandBookedDates(bookedDates, availabilityRules.preparationDays),
        [bookedDates, availabilityRules.preparationDays],
    )
    const dateConfig = useMemo(
        () => ({
            // tanggal lewat / sebelum advance notice tidak bisa dipilih
            minDate: availabilityRules.minCheckIn.toDate(),
            ...(availabilityRules.maxDate
                ? { maxDate: availabilityRules.maxDate.toDate() }
                : {}),
        }),
        [availabilityRules],
    )
    const dateRules = useMemo(
        () => ({
            checkInDisabledWeekdays: availabilityRules.restrictedWeekdays,
            minNights: availabilityRules.minNights,
            maxNights: availabilityRules.maxNights,
        }),
        [availabilityRules],
    )

    // klik accommodation: scroll ke form, lalu buka kalender (fokus Check-In)
    // supaya tanggal yang bisa dipilih langsung terlihat
    const selectAt = selectVariant?.at || 0
    useEffect(() => {
        if (!selectAt) return

        wrapRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })

        // tunggu scroll selesai -> posisi popup (atas/bawah) dihitung benar
        const timer = setTimeout(() => {
            const input = document.getElementById(dateId + '-fromDate')
            input?.blur()
            input?.focus({ preventScroll: true })
        }, 600)

        return () => clearTimeout(timer)
    }, [selectAt])

    const hasVariants = !!variants?.length
    const title =
        listingName || (isSelectVariant ? '' : propertyVariant?.nickname)

    return (
        <>
            <div
                ref={wrapRef}
                className="p-4 border border-neutral-200 rounded-4">
                {title ? (
                    <p className="fs-18 font-tt-drugs fw-600 text-grey-200 pt-2">
                        {title}
                    </p>
                ) : null}

                <FormWrap actions={{ handleSubmit: () => _handleSubmit() }}>
                    <WrapFormContext
                        formRequest={{ formRequest }}
                        actions={{
                            change: _handleChange,
                        }}>
                        <div className="vstack gap-3 mb-4">
                            {isSelectVariant ? (
                                <div className="border-bottomP pb-0">
                                    <LabelForm>Property</LabelForm>
                                    <FormSelectOption
                                        name="variantId"
                                        value={variantId}
                                        className="form-property"
                                        disabled={
                                            isLoadingVariants || !hasVariants
                                        }>
                                        <option value="">
                                            {isLoadingVariants
                                                ? 'Loading...'
                                                : hasVariants
                                                  ? 'Select property'
                                                  : 'No property available'}
                                        </option>
                                        {variants?.map((v) => (
                                            <option
                                                key={v.guestyId}
                                                value={v.guestyId}>
                                                {v.nickname}
                                                {v.guests
                                                    ? ` (max ${v.guests} guests)`
                                                    : ''}
                                            </option>
                                        ))}
                                    </FormSelectOption>
                                </div>
                            ) : null}
                            <div className="border-bottomP pb-0">
                                <LabelForm>check-in & Check-out</LabelForm>
                                {/* context sendiri: kalender membaca
                                    fromDate / toDate langsung dari form */}
                                <WrapFormContext
                                    formRequest={formRequest}
                                    actions={{ change: _handleChange }}>
                                    <FormDateRangeCalendar
                                        id={dateId}
                                        className="form-property"
                                        config={dateConfig}
                                        isIconArrow
                                        placeholderFrom="Check-In"
                                        placeholderTo="Check-Out"
                                        align="end"
                                        unavailableDates={unavailableDates}
                                        rules={dateRules}
                                        prices={datePrices}
                                        // belum pilih property -> tidak ada
                                        // data yang ditunggu
                                        isDateLoaded={
                                            listingId ? isDateLoaded : undefined
                                        }
                                        onMonthChange={fetchBookedDates}
                                    />
                                </WrapFormContext>
                            </div>
                            <div className="border-bottomP pb-0">
                                <LabelForm>Guest</LabelForm>
                                <FormInput
                                    name="guest"
                                    placeholder={
                                        guestLimit
                                            ? `Max ${guestLimit} guests`
                                            : 'Number of guests'
                                    }
                                    className="form-property"
                                    // type="number"
                                    isNumberOnly
                                    value={formRequest.guest}
                                />
                            </div>
                            <div className="border-bottomP pb-0">
                                <LabelForm>Promo Code</LabelForm>
                                <FormInput
                                    name="couponCode"
                                    placeholder="Enter promo code (optional)"
                                    className="form-property"
                                    value={formRequest.couponCode}
                                />
                            </div>
                        </div>
                    </WrapFormContext>

                    <BtnPrimary
                        type="submit"
                        isLoading={isLoading}
                        isDisabled={
                            isLoading ||
                            (isSelectVariant &&
                                (isLoadingVariants || !hasVariants))
                        }
                        className="rounded-pillP w-100 text-uppercase">
                        Check Availability
                    </BtnPrimary>
                </FormWrap>

                {error ? (
                    <p className="fs-14 text-danger mt-3 mb-0">{error}</p>
                ) : null}

                {booking ? (
                    <div className="vstack gap-2 mt-4">
                        <div className="d-flex justify-content-between fs-14 text-grey-300">
                            <span>
                                {formatMoney(
                                    booking.accommodation / booking.nights,
                                    booking.currency,
                                )}{' '}
                                x {booking.nights} night
                                {booking.nights > 1 ? 's' : ''}
                            </span>
                            <span>
                                {formatMoney(
                                    booking.accommodation,
                                    booking.currency,
                                )}
                            </span>
                        </div>
                        {booking.discount ? (
                            <div className="d-flex justify-content-between fs-14 text-primary">
                                <span>
                                    Promo
                                    {booking.couponCode
                                        ? ` (${booking.couponCode})`
                                        : ''}
                                </span>
                                <span>
                                    -
                                    {formatMoney(
                                        booking.discount,
                                        booking.currency,
                                    )}
                                </span>
                            </div>
                        ) : null}
                        {booking.fees > 0 ? (
                            <div className="d-flex justify-content-between fs-14 text-grey-300">
                                <span>Fees</span>
                                <span>
                                    {formatMoney(
                                        booking.fees,
                                        booking.currency,
                                    )}
                                </span>
                            </div>
                        ) : null}
                        {booking.taxes > 0 ? (
                            <div className="d-flex justify-content-between fs-14 text-grey-300">
                                <span>Taxes</span>
                                <span>
                                    {formatMoney(
                                        booking.taxes,
                                        booking.currency,
                                    )}
                                </span>
                            </div>
                        ) : null}
                        <div className="d-flex justify-content-between pt-2 border-top text-grey-200">
                            <span className="fs-14 fw-600 text-uppercase">
                                Total
                            </span>
                            <span className="fs-24">
                                {formatMoney(booking.total, booking.currency)}
                            </span>
                        </div>
                        <div className="mt-2">
                            <BookingPayInfo
                                amount={formatMoney(
                                    booking.total,
                                    booking.currency,
                                )}
                            />
                        </div>
                        <BtnPrimary
                            type="button"
                            handle={_handleBookNow}
                            className="w-100 text-uppercase mt-2">
                            Book Now
                        </BtnPrimary>
                    </div>
                ) : null}

                <hr />

                <div className="row g-2">
                    <div className="col-lg-6 col-md-12">
                        <BtnPrimary
                            type="button"
                            className="rounded-pill w-100">
                            SHARE
                        </BtnPrimary>
                    </div>
                    <div className="col-lg-6 col-md-12">
                        <BtnPrimary
                            type="button"
                            className="rounded-pill w-100"
                            isOutline>
                            ASK QUESTION
                        </BtnPrimary>
                    </div>
                </div>
            </div>
        </>
    )
}

export default PropertyVariantBooking
