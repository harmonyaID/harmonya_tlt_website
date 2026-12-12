'use client'
import usePropertyTagList from '@/page/property/hook/usePropertyTagList'
import SelectOption from '@/component/form/SelectOption'
import { useHookContextForm } from '@/context/Form.Context'
import joinClassNameHelper from '@/helper/joinClassName.helper'
import {
    PROPERTY_FILTER_SELECT_CLASS,
    propertyFilterSelectProps,
} from '@/page/property/component/propertyFilterSelect.config'
import {
    multiCheckComponents,
    multiCheckOthers,
    multiCheckStyles,
    multiCheckValue,
} from '@/component/form/selectMultiCheck.config'

const ALL_OPTION = { value: '', label: 'All' }

// Filter Collection di list (property tag, lihat usePropertyTagList).
// Multi select: nilai form = array id tag ([] = semua collection).
// - pill lebarnya tetap, jadi pilihan diringkas di teks pill:
//   "Collection: All" / "Collection: <nama>" / "Collection (3)"
// - opsi ber-checkbox dan bisa dicari; menu tetap terbuka saat memilih;
//   opsi "All" mengosongkan pilihan
const PropertyFormSelectTag = (props: any) => {
    const { tagList } = usePropertyTagList()
    const ctx = useHookContextForm()

    const name = props.name || 'tagId'
    const raw = ctx.__value?.[name]
    const ids: string[] = (Array.isArray(raw) ? raw : raw ? [raw] : []).map(
        String,
    )
    const selected = tagList.filter((tag) => ids.includes(tag.value))

    // lebih dari 1 pilihan -> jumlahnya saja, supaya muat di pill
    const pillText =
        selected.length === 0
            ? 'Collection: All'
            : selected.length === 1
              ? `Collection: ${selected[0].label}`
              : `Collection (${selected.length})`

    const base = propertyFilterSelectProps('Collection')

    return (
        <SelectOption
            name={name}
            className={joinClassNameHelper(
                PROPERTY_FILTER_SELECT_CLASS,
                props?.classNameSelect,
                props?.className,
            )}
            placeholder={pillText}
            options={[ALL_OPTION, ...tagList]}
            value={selected}
            isMulti
            // klik "All" -> kosongkan pilihan
            onChange={(data: any, meta: any) =>
                ctx.__handleChange(name, multiCheckValue(data, meta))
            }
            otherConfigStyles={{
                ...base.otherConfigStyles,
                ...multiCheckStyles,
            }}
            // opsi ber-checkbox + bisa dicari; pilihan ditampilkan lewat
            // teks pill (placeholder)
            others={{
                ...base.others,
                ...multiCheckOthers,
                components: {
                    ...base.others.components,
                    ...multiCheckComponents,
                },
            }}
        />
    )
}

export default PropertyFormSelectTag
