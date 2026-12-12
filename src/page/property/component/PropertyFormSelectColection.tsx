import usePropertyTagList from '@/page/property/hook/usePropertyTagList'
import SelectOptionGeneral from '@/common/dataForm/SelectOptionGeneral'
import SelectOption from '@/component/form/SelectOption'
import { useHookContextForm } from '@/context/Form.Context'
import joinClassNameHelper from '@/helper/joinClassName.helper'
import {
    multiCheckComponents,
    multiCheckOthers,
    multiCheckStyles,
    multiCheckValue,
} from '@/component/form/selectMultiCheck.config'

// nilai form bisa array id, string "1,2" (dari state search), atau 1 id
const toIds = (raw: any): string[] =>
    (Array.isArray(raw) ? raw : raw ? String(raw).split(',') : [])
        .map(String)
        .filter(Boolean)

// Collection di hero = property tag (SrvPropertyTag)
// - default: pilih 1 collection
// - `isMulti`: bisa pilih banyak, nilai form = array id tag.
//   Pilihan diringkas di teks select ("<nama>" / "3 collections") supaya
//   tinggi form hero tidak berubah; opsi pertama mengosongkan pilihan.
//   Opsi ber-checkbox dan bisa dicari (selectMultiCheck.config).
const PropertyFormSelectTreeOption = (props: any) => {
    const { tagList } = usePropertyTagList()
    const ctx = useHookContextForm()

    const name = props.name || 'tagId'
    const className = joinClassNameHelper(
        props?.classNameSelect,
        props?.className,
    )
    const allOption = { value: '', label: props.placeholder || 'Type All' }
    const options = [
        allOption,
        ...tagList.map((vm) => ({
            value: vm.value,
            label: vm.label,
        })),
    ]

    if (props.isMulti) {
        const ids = toIds(ctx.__value?.[name])
        const selected = tagList.filter((tag) => ids.includes(tag.value))

        const text =
            selected.length === 0
                ? props.placeholder || 'Type'
                : selected.length === 1
                  ? selected[0].label
                  : `${selected.length} Collections`

        return (
            <SelectOption
                name={name}
                className={className}
                placeholder={text}
                options={options}
                value={selected}
                isMulti
                // klik opsi pertama ("All") -> kosongkan pilihan
                onChange={(data: any, meta: any) =>
                    ctx.__handleChange(name, multiCheckValue(data, meta))
                }
                // opsi ber-checkbox + bisa dicari; pilihan ditampilkan
                // lewat teks select (placeholder)
                otherConfigStyles={multiCheckStyles}
                others={{
                    ...multiCheckOthers,
                    components: multiCheckComponents,
                }}
            />
        )
    }

    return (
        <SelectOptionGeneral
            name={name}
            className={className}
            placeholder={props.placeholder || 'Type'}
            options={options}
        />
    )
}

export default PropertyFormSelectTreeOption
