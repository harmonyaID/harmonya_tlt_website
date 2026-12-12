import { components } from 'react-select'

// ---------------------------------------------------------------------
// Style select "pill" di baris FILTER (list stay & property result),
// mengikuti UI: `Property type: All ⌄` — tinggi 34px, border #555,
// lebar tetap (diatur .property-filter-select), teks panjang dipotong "…".
// - opsi di menu tampil pendek ("All", "Villa", "1"), nilai terpilih
//   tampil dengan prefix ("Bedroom: 1")
// ---------------------------------------------------------------------

const TEXT_COLOR = '#626262'

const DropdownIndicator = (props: any) => (
    <components.DropdownIndicator {...props}>
        <svg
            width="15"
            height="9"
            viewBox="0 0 15 9"
            fill="none"
            aria-hidden="true">
            <path d="M1 1L7.526 7.526L14.052 1" stroke="currentColor" />
        </svg>
    </components.DropdownIndicator>
)

const text = {
    color: TEXT_COLOR,
    fontSize: '14px',
    letterSpacing: '0.04em',
    lineHeight: 1.2,
}

const filterStyles = {
    control: (styles: any, { isFocused, menuIsOpen }: any) => ({
        ...styles,
        minHeight: 34,
        height: 34,
        borderWidth: '1px',
        borderColor: isFocused || menuIsOpen ? '#138f8f' : '#555555',
        borderRadius: '50rem',
        backgroundColor: '#ffffff',
        boxShadow: 'none',
        cursor: 'pointer',
        flexWrap: 'nowrap',
        '&:hover': { borderColor: '#138f8f' },
    }),
    valueContainer: (styles: any) => ({
        ...styles,
        padding: '0 0 0 13px',
        flexWrap: 'nowrap',
        minWidth: 0,
    }),
    singleValue: (styles: any) => ({
        ...styles,
        ...text,
        margin: 0,
    }),
    placeholder: (styles: any) => ({
        ...styles,
        ...text,
        margin: 0,
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        textOverflow: 'ellipsis',
    }),
    // teks saat mengetik (select yang bisa dicari)
    input: (styles: any) => ({ ...styles, ...text, margin: 0, padding: 0 }),
    indicatorsContainer: (styles: any) => ({
        ...styles,
        backgroundColor: 'transparent',
    }),
    dropdownIndicator: (styles: any) => ({
        ...styles,
        color: TEXT_COLOR,
        padding: '0 11px 0 14px',
        '&:hover': { color: TEXT_COLOR },
    }),
    menu: (styles: any) => ({
        ...styles,
        backgroundColor: '#ffffff',
        borderRadius: '8px',
        overflow: 'hidden',
        marginTop: '5px',
        zIndex: 2000,
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
        // menu boleh lebih lebar dari pill (nama opsi panjang)
        width: 'max-content',
        minWidth: '100%',
        maxWidth: '280px',
    }),
}

// props tambahan untuk SelectOptionGeneral
// ex: <SelectOptionGeneral {...propertyFilterSelectProps('Bedroom')} />
export const propertyFilterSelectProps = (prefix: string) => ({
    otherConfigStyles: filterStyles,
    others: {
        // selalu ada nilai ("All") -> tidak perlu tombol clear / ketik
        isClearable: false,
        isSearchable: false,
        components: { DropdownIndicator },
        formatOptionLabel: (option: any, meta: any) =>
            meta?.context === 'value'
                ? `${prefix}: ${option.label}`
                : option.label,
    },
})

export const PROPERTY_FILTER_SELECT_CLASS = 'property-filter-select'
