'use client'

import { useEffect, useId, useRef, useState, FC } from 'react'
import moment from 'moment'
import { isEmpty, isFunction } from 'lodash'
import { ChevronLeft, ChevronRight } from 'react-feather'
import { useHookContextForm } from '@/context/Form.Context'
import joinClassNameHelper from '@/helper/joinClassName.helper'

// format nilai di input & form (sama dengan FormRangeDatepicker "dd M yyyy")
const VALUE_FORMAT = 'DD MMM YYYY'
const KEY_FORMAT = 'YYYY-MM-DD'
const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
// perkiraan tinggi popup, untuk menentukan buka ke atas / ke bawah
const POPUP_HEIGHT = 360

interface FormDateRangeCalendarProps {
    id?: string
    startName?: string
    endName?: string
    className?: string
    classInput?: string
    placeholderFrom?: string
    placeholderTo?: string
    isIconArrow?: boolean
    disabled?: boolean
    config?: { minDate?: Date | string; maxDate?: Date | string } | any
    actions?: {
        onChange: (name: string, value: any) => void
    }
    // tanggal (YYYY-MM-DD) yang sudah dibooking -> dicoret & tidak bisa dipilih
    unavailableDates?: Set<string>
    // range bulan yang sedang tampil (saat popup terbuka), untuk fetch data
    onMonthChange?: (startDate: string, endDate: string) => void
    // 'end' -> popup rata kanan (mis. form di kolom kanan halaman)
    align?: 'start' | 'end'
    // aturan menginap (sama dengan kalender Availability)
    rules?: {
        checkInDisabledWeekdays?: number[] // 0-6 (Su-Sa), tidak boleh check-in
        minNights?: number | null
        maxNights?: number | null
    }
}

const startOfDay = (value: Date | moment.Moment) =>
    moment(value).startOf('day')

const parseValue = (value: string) => {
    if (!value) return null
    const date = moment(value, VALUE_FORMAT, true).isValid()
        ? moment(value, VALUE_FORMAT, true)
        : moment(value, VALUE_FORMAT)
    return date.isValid() ? date.startOf('day') : null
}

/**
 * Date range picker: 2 input (Check-In → Check-Out) dengan 1 popup kalender
 * 2 bulan. Klik pertama = tanggal mulai, klik kedua = tanggal akhir.
 */
const FormDateRangeCalendar: FC<FormDateRangeCalendarProps> = ({
    id = '',
    startName = 'fromDate',
    endName = 'toDate',
    className = '',
    classInput = '',
    placeholderFrom = 'Check-In',
    placeholderTo = 'Check-Out',
    isIconArrow = true,
    disabled = false,
    config = {},
    actions,
    unavailableDates,
    onMonthChange,
    align = 'start',
    rules,
}) => {
    const ctx = useHookContextForm()
    const defaultId = useId()
    const wrapRef = useRef<HTMLDivElement>(null)

    const idInput = id || 'date-range-calendar-' + defaultId

    const formValue = !isEmpty(ctx.__value) ? ctx.__value : {}
    const startValue: string = formValue?.[startName] || ''
    const endValue: string = formValue?.[endName] || ''
    const start = parseValue(startValue)
    const end = parseValue(endValue)

    const minDate = config?.minDate ? startOfDay(config.minDate) : null
    const maxDate = config?.maxDate ? startOfDay(config.maxDate) : null

    const [isOpen, setIsOpen] = useState(false)
    const [isTop, setIsTop] = useState(false)
    // 'start' -> klik berikutnya memilih check-in, 'end' -> memilih check-out
    const [picking, setPicking] = useState<'start' | 'end'>('start')
    const [hoverDate, setHoverDate] = useState<moment.Moment | null>(null)
    const [viewMonth, setViewMonth] = useState(() =>
        (start || minDate || moment()).clone().startOf('month'),
    )
    const [monthCount, setMonthCount] = useState(2)

    const _emit = (name: string, value: moment.Moment | null) => {
        const formatted = value ? value.format(VALUE_FORMAT) : ''
        if (isFunction(ctx.__handleChange) && !isEmpty(ctx.__value)) {
            ctx.__handleChange(name, formatted)
        } else {
            actions?.onChange?.(name, formatted)
        }
    }

    const _open = (mode: 'start' | 'end') => {
        if (disabled) return

        // desktop 2 bulan, mobile 1 bulan
        setMonthCount(window.innerWidth >= 768 ? 2 : 1)

        // buka ke atas jika ruang di bawah tidak cukup
        const rect = wrapRef.current?.getBoundingClientRect()
        if (rect) {
            const spaceBelow = window.innerHeight - rect.bottom
            setIsTop(spaceBelow < POPUP_HEIGHT && rect.top > spaceBelow)
        }

        const nextMode = mode === 'end' && start ? 'end' : 'start'
        setPicking(nextMode)
        setHoverDate(null)

        const focusDate = (nextMode === 'end' ? end || start : start) || null
        setViewMonth(
            (focusDate || minDate || moment()).clone().startOf('month'),
        )
        setIsOpen(true)
    }

    const _close = () => {
        setIsOpen(false)
        setHoverDate(null)
    }

    // klik di luar / tombol Esc -> tutup
    useEffect(() => {
        if (!isOpen) return

        const onMouseDown = (e: MouseEvent) => {
            if (!wrapRef.current?.contains(e.target as Node)) _close()
        }
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') _close()
        }

        document.addEventListener('mousedown', onMouseDown)
        document.addEventListener('keydown', onKeyDown)
        return () => {
            document.removeEventListener('mousedown', onMouseDown)
            document.removeEventListener('keydown', onKeyDown)
        }
    }, [isOpen])

    // popup terbuka / pindah bulan -> minta data tanggal yang sudah dibooking
    const viewMonthKey = viewMonth.format('YYYY-MM')
    useEffect(() => {
        if (!isOpen || !onMonthChange) return
        const from = moment(viewMonthKey, 'YYYY-MM')
        onMonthChange(
            from.format(KEY_FORMAT),
            from.clone().add(1, 'month').endOf('month').format(KEY_FORMAT),
        )
    }, [isOpen, viewMonthKey, onMonthChange])

    const _isDisabled = (date: moment.Moment) =>
        (minDate && date.isBefore(minDate, 'day')) ||
        (maxDate && date.isAfter(maxDate, 'day'))

    // tanggal booked pertama setelah check-in = batas check-out
    // (boleh check-out di tanggal itu, tapi tidak boleh melewatinya)
    const startKey = start ? start.format(KEY_FORMAT) : ''
    let checkoutLimitKey = ''
    if (startKey && unavailableDates?.size) {
        unavailableDates.forEach((key) => {
            if (key > startKey && (!checkoutLimitKey || key < checkoutLimitKey))
                checkoutLimitKey = key
        })
    }

    const minNights = Number(rules?.minNights) > 0 ? Number(rules?.minNights) : 1
    const maxNights = Number(rules?.maxNights) > 0 ? Number(rules?.maxNights) : 0

    // tanggal yang tidak bisa dipilih karena booked / aturan menginap
    const _isBooked = (date: moment.Moment) => {
        const key = date.format(KEY_FORMAT)

        // sedang memilih check-out
        if (picking === 'end' && start && startKey && key >= startKey) {
            if (key === startKey) return false
            const nights = date.diff(start, 'days')
            return (
                (!!checkoutLimitKey && key > checkoutLimitKey) ||
                nights < minNights ||
                (!!maxNights && nights > maxNights)
            )
        }

        // memilih check-in
        return (
            !!unavailableDates?.has(key) ||
            !!rules?.checkInDisabledWeekdays?.includes(date.day())
        )
    }

    const _selectDate = (date: moment.Moment) => {
        if (_isDisabled(date) || _isBooked(date)) return

        // pilih check-in (atau klik sebelum check-in saat memilih check-out)
        if (picking === 'start' || !start || date.isBefore(start, 'day')) {
            _emit(startName, date)
            _emit(endName, null)
            setPicking('end')
            return
        }

        // check-out minimal 1 malam setelah check-in
        if (date.isSame(start, 'day')) return

        _emit(endName, date)
        setPicking('start')
        _close()
    }

    // range yang ditampilkan (termasuk preview saat hover memilih check-out)
    const rangeEnd =
        picking === 'end' && start && hoverDate && hoverDate.isAfter(start)
            ? hoverDate
            : end

    const _cellClass = (date: moment.Moment) => {
        const isStart = start && date.isSame(start, 'day')
        const isEnd = rangeEnd && date.isSame(rangeEnd, 'day')
        const inRange =
            start &&
            rangeEnd &&
            date.isAfter(start, 'day') &&
            date.isBefore(rangeEnd, 'day')

        const isBooked = _isBooked(date)

        return joinClassNameHelper('datepicker-cell day', {
            disabled: !!_isDisabled(date) || isBooked,
            booked: isBooked,
            selected: !!(isStart || isEnd),
            'range-start': !!(isStart && rangeEnd),
            'range-end': !!(isEnd && start),
            range: !!inRange,
            'is-hover-end':
                !!(isEnd && picking === 'end' && hoverDate && !end),
        })
    }

    const _renderMonth = (month: moment.Moment, index: number) => {
        const firstDay = month.clone().startOf('month')
        const leading = firstDay.day()
        const daysInMonth = month.daysInMonth()

        const canPrev =
            !minDate || viewMonth.isAfter(minDate.clone().startOf('month'))
        const lastView = viewMonth.clone().add(monthCount - 1, 'month')
        const canNext =
            !maxDate || lastView.isBefore(maxDate.clone().startOf('month'))

        return (
            <div className="datepicker-main wp-range-calendar-month" key={index}>
                <div className="wp-range-calendar-header">
                    {index === 0 ? (
                        <button
                            type="button"
                            className="wp-range-calendar-nav"
                            disabled={!canPrev}
                            aria-label="Previous month"
                            onClick={() =>
                                setViewMonth((m) =>
                                    m.clone().subtract(1, 'month'),
                                )
                            }>
                            <ChevronLeft size={18} />
                        </button>
                    ) : (
                        <span className="wp-range-calendar-nav-space" />
                    )}

                    <span className="wp-range-calendar-title">
                        {month.format('MMMM YYYY')}
                    </span>

                    {index === monthCount - 1 ? (
                        <button
                            type="button"
                            className="wp-range-calendar-nav"
                            disabled={!canNext}
                            aria-label="Next month"
                            onClick={() =>
                                setViewMonth((m) => m.clone().add(1, 'month'))
                            }>
                            <ChevronRight size={18} />
                        </button>
                    ) : (
                        <span className="wp-range-calendar-nav-space" />
                    )}
                </div>

                <div className="datepicker-view">
                    <div className="days">
                        <div className="days-of-week">
                            {DAYS_OF_WEEK.map((dow) => (
                                <span className="dow" key={dow}>
                                    {dow}
                                </span>
                            ))}
                        </div>

                        <div
                            className="datepicker-grid"
                            onMouseLeave={() => setHoverDate(null)}>
                            {Array.from({ length: leading }).map((_, i) => (
                                <span
                                    key={'empty-' + i}
                                    className="datepicker-cell day wp-range-calendar-empty"
                                />
                            ))}

                            {Array.from({ length: daysInMonth }).map((_, i) => {
                                const date = firstDay.clone().add(i, 'day')
                                return (
                                    <span
                                        key={date.format('YYYY-MM-DD')}
                                        className={_cellClass(date)}
                                        onMouseEnter={() =>
                                            picking === 'end' &&
                                            setHoverDate(
                                                _isDisabled(date) ||
                                                    _isBooked(date)
                                                    ? null
                                                    : date,
                                            )
                                        }
                                        onClick={() => _selectDate(date)}>
                                        {date.date()}
                                    </span>
                                )
                            })}
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="wp-custom-datepicker wp-range-calendar" ref={wrapRef}>
            <div
                id={idInput}
                className={joinClassNameHelper(
                    'input-daterange row align-items-center',
                    className,
                )}>
                <div className="col pe-0">
                    <div className="wp-input-group-append">
                        <input
                            id={idInput + '-' + startName}
                            type="text"
                            name={startName}
                            value={startValue}
                            className={joinClassNameHelper(
                                'startDate form-control',
                                classInput,
                                { focus: isOpen && picking === 'start' },
                            )}
                            placeholder={placeholderFrom}
                            autoComplete="off"
                            disabled={disabled}
                            readOnly
                            onClick={() => _open('start')}
                            onFocus={() => !isOpen && _open('start')}
                        />
                    </div>
                </div>

                <div className="col-auto px-0">
                    <div className="input-group-addon">
                        {isIconArrow ? '→' : 'to'}
                    </div>
                </div>

                <div className="col ps-0">
                    <div className="wp-input-group-append">
                        <input
                            id={idInput + '-' + endName}
                            type="text"
                            name={endName}
                            value={endValue}
                            className={joinClassNameHelper(
                                'endDate form-control',
                                classInput,
                                { focus: isOpen && picking === 'end' },
                            )}
                            placeholder={placeholderTo}
                            autoComplete="off"
                            disabled={disabled}
                            readOnly
                            onClick={() => _open('end')}
                            onFocus={() => !isOpen && _open('end')}
                        />
                    </div>
                </div>
            </div>

            {isOpen ? (
                <div
                    className={joinClassNameHelper(
                        'datepicker datepicker-dropdown active wp-range-calendar-popup',
                        {
                            'datepicker-orient-top': isTop,
                            'wp-range-calendar-popup-end': align === 'end',
                        },
                    )}>
                    <div className="datepicker-picker">
                        <div className="wp-range-calendar-months">
                            {Array.from({ length: monthCount }).map((_, i) =>
                                _renderMonth(
                                    viewMonth.clone().add(i, 'month'),
                                    i,
                                ),
                            )}
                        </div>
                    </div>
                </div>
            ) : null}
        </div>
    )
}

export default FormDateRangeCalendar
