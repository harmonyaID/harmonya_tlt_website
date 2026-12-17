'use client'
import usePropertyTypeList from '@/page/property/hook/usePropertyTypeList'
import { useHookContextForm } from '@/context/Form.Context'

// Type yang ditampilkan di filter stay (urut sesuai daftar ini). Dicocokkan
// dengan nama property type dari API, jadi id tidak perlu ditulis di kode.
const SHOWN_TYPES = ['villa', 'resort']

// Filter Property type di list stay: checkbox (bisa pilih lebih dari satu).
// Nilai form = array id type ([] = semua type).
const PropertyFormCheckType = ({ name = 'typeId' }: { name?: string }) => {
    const { typeList } = usePropertyTypeList()
    const ctx = useHookContextForm()

    const raw = ctx.__value?.[name]
    const ids: string[] = (Array.isArray(raw) ? raw : raw ? [raw] : []).map(
        String,
    )

    const options = SHOWN_TYPES.map((typeName) =>
        typeList.find((type) => type.label.trim().toLowerCase() === typeName),
    ).filter((type) => !!type)

    if (!options.length) return null

    const _toggle = (value: string) =>
        ctx.__handleChange(
            name,
            ids.includes(value)
                ? ids.filter((id) => id !== value)
                : [...ids, value],
        )

    return (
        <div
            className="property-filter-type"
            role="group"
            aria-label="Property type">
            {options.map((type) => (
                <label key={type.value} className="property-filter-check">
                    <input
                        type="checkbox"
                        checked={ids.includes(type.value)}
                        onChange={() => _toggle(type.value)}
                    />
                    <span className="property-filter-check__box" />
                    <span>{type.label}</span>
                </label>
            ))}
        </div>
    )
}

export default PropertyFormCheckType
