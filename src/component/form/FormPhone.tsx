import { useEffect, useMemo, useRef, useState } from 'react'
import PhoneInput, {
    Country,
    getCountries,
    getCountryCallingCode,
} from 'react-phone-number-input'
import PhoneNumberInput from 'react-phone-number-input/input'
import en from 'react-phone-number-input/locale/en.json'
import 'react-phone-number-input/style.css'
import { FormInputProps } from '@/component/form/type/componentForm.type'
import { useHookContextForm } from '@/context/Form.Context'
import useComponentInputConfigHook from '@/hook/base/useComponentInputConfig.hook'
import _ from 'lodash'
import { eventChange } from '@/helper/base/actionEvent.helper'

const FormPhone = (
    props: FormInputProps & {
        isUseHook?: boolean
        variant?: 'default' | 'underline'
        defaultCountry?: Country
    },
) => {
    const ctx = useHookContextForm()

    const { dataValue, handleChange } = useComponentInputConfigHook(
        ctx,
        props?.actions?.onChange || null,
        props.name,
        props.value,
    )

    const {
        id = '',
        className = '',
        name = '',
        classNameInput = '',
        type = 'text',
        autoComplete = 'off',
        placeholder = '',
        icon = '',
        classNameIcon = '',

        required = false,
        disabled = false,
        readOnly = false,

        isNumberOnly = false,
        isCheckMinInput = false,
        isCheckMaxInput = false,
        isUseHook = true,
        variant = 'default',
        defaultCountry = 'AU',

        handleIcon = () => {},

        actions,

        min = '',
        max = '',
        other,
    } = props

    const [country, setCountry] = useState<Country>(defaultCountry)

    // Local value keeps the library's input stable; a stale prop while typing
    // fast makes its internal effects ping-pong (max update depth exceeded).
    const [phone, setPhone] = useState(dataValue)
    const lastEmitted = useRef(dataValue)

    useEffect(() => {
        if (dataValue !== lastEmitted.current) {
            lastEmitted.current = dataValue
            setPhone(dataValue)
        }
    }, [dataValue])
    const [open, setOpen] = useState(false)

    const [search, setSearch] = useState('')

    const countries = getCountries()

    const filteredCountries = useMemo(() => {
        const q = search.trim().toLowerCase().replace(/^\+/, '')
        if (!q) return countries
        return countries.filter(
            (code) =>
                (en[code] || '').toLowerCase().includes(q) ||
                code.toLowerCase().includes(q) ||
                getCountryCallingCode(code).startsWith(q),
        )
    }, [countries, search])

    const _handleChange = (value) => {
        if (value === lastEmitted.current) return
        lastEmitted.current = value
        setPhone(value)

        if (!_.isEmpty(ctx.__value) && isUseHook) {
            ctx.__handleChange(name, value)
        } else {
            actions?.onChange?.(props.name, value)
        }
    }

    const isUnderline = variant === 'underline'

    const underlineReset = {
        border: 'none',
        borderBottom: '1px solid var(--bs-border-color, #dee2e6)',
        borderRadius: 0,
        boxShadow: 'none',
        backgroundColor: 'transparent',
    }

    return (
        <div className={className}>
            <div className="input-group flex-nowrap">
                <div className="dropdown">
                    <button
                        type="button"
                        className={`btn dropdown-toggle ${isUnderline ? '' : 'border'}`}
                        style={
                            isUnderline
                                ? underlineReset
                                : { borderRadius: '7px 0 0 7px' }
                        }
                        onClick={() => {
                            setOpen(!open)
                            setSearch('')
                        }}>
                        +{getCountryCallingCode(country)}
                    </button>

                    {open && (
                        <div
                            className="dropdown-menu show"
                            style={{
                                maxHeight: 250,
                                overflowY: 'auto',
                            }}>
                            <div
                                className="px-2 pb-2"
                                style={{
                                    position: 'sticky',
                                    top: 0,
                                    background: '#fff',
                                    zIndex: 1,
                                }}>
                                <input
                                    type="text"
                                    className="form-control form-control-sm form-input-no-focus"
                                    placeholder="Search country"
                                    value={search}
                                    autoFocus
                                    onChange={(e) => setSearch(e.target.value)}
                                    onClick={(e) => e.stopPropagation()}
                                />
                            </div>
                            {filteredCountries.length === 0 && (
                                <div className="dropdown-item-text text-muted">
                                    No country found
                                </div>
                            )}
                            {filteredCountries.map((code) => (
                                <button
                                    type="button"
                                    key={code}
                                    className="dropdown-item"
                                    onClick={() => {
                                        setCountry(code)
                                        setOpen(false)
                                        setSearch('')
                                    }}>
                                    {en[code]} (+{getCountryCallingCode(code)})
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                <PhoneNumberInput
                    country={country}
                    international
                    value={phone}
                    onChange={(value) => _handleChange(value as Country)}
                    className="form-control form-input-no-focus"
                    style={isUnderline ? underlineReset : undefined}
                    placeholder={placeholder || 'Phone number'}
                />
            </div>
        </div>
    )
}

export default FormPhone
