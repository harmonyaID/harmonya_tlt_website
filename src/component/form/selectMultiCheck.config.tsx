import { components } from 'react-select'

// ---------------------------------------------------------------------
// Tambahan untuk SelectOption multi select "checkbox":
// - tiap opsi punya checkbox (tercentang = terpilih)
// - bisa dicari (ketik untuk menyaring opsi)
// - menu tetap terbuka saat memilih, pilihan TIDAK dirender sebagai chip
//   di control (komponen pemakai menampilkan ringkasan lewat placeholder)
// - opsi dengan value '' = "All": tercentang saat tidak ada yang dipilih
// ex:
//   <SelectOption isMulti others={{ ...multiCheckOthers }}
//       otherConfigStyles={{ ...multiCheckStyles }} />
// ---------------------------------------------------------------------

const PRIMARY = '#138f8f'

const CheckOption = (props: any) => (
    // class: menimpa latar teal opsi terpilih (_custom-select.scss)
    <components.Option {...props} className="slc-check-option">
        <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span
                aria-hidden="true"
                style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    width: 16,
                    height: 16,
                    border: `1.5px solid ${props.isSelected ? PRIMARY : '#9a9a9a'}`,
                    borderRadius: 3,
                    backgroundColor: props.isSelected ? PRIMARY : '#ffffff',
                    transition: 'all 0.15s ease',
                }}>
                {props.isSelected ? (
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                        <path
                            d="M1 4L3.8 6.8L9 1.2"
                            stroke="#ffffff"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                ) : null}
            </span>
            <span style={{ minWidth: 0 }}>{props.children}</span>
        </span>
    </components.Option>
)

export const multiCheckOthers = {
    isClearable: false,
    isSearchable: true,
    closeMenuOnSelect: false,
    hideSelectedOptions: false,
    controlShouldRenderValue: false,
    noOptionsMessage: () => 'No results',
    isOptionSelected: (option: any, value: any[]) =>
        option.value === ''
            ? !value?.length
            : !!value?.some((v) => v.value === option.value),
}

export const multiCheckComponents = { Option: CheckOption }

// opsi terpilih ditandai checkbox, bukan latar teal
export const multiCheckStyles = {
    option: (styles: any, { isFocused, isDisabled }: any) => ({
        ...styles,
        backgroundColor: isFocused ? '#e8f5f5' : '#ffffff',
        color: isDisabled ? '#adb5bd' : '#212529',
        fontSize: '14px',
        cursor: isDisabled ? 'not-allowed' : 'pointer',
        borderRadius: '6px',
        ':active': { backgroundColor: '#d5eded' },
    }),
}

// nilai onChange react-select -> array id ([] bila opsi "All" diklik)
export const multiCheckValue = (data: any, meta: any): string[] =>
    meta?.option?.value === ''
        ? []
        : (data || []).map((item: any) => item.value).filter(Boolean)
