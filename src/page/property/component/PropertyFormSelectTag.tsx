'use client'
import usePropertyTagList from '@/page/property/hook/usePropertyTagList'
import SelectOptionGeneral from '@/common/dataForm/SelectOptionGeneral'
import joinClassNameHelper from '@/helper/joinClassName.helper'
import {
    PROPERTY_FILTER_SELECT_CLASS,
    propertyFilterSelectProps,
} from '@/page/property/component/propertyFilterSelect.config'

// Filter Collection di list (property tag, lihat usePropertyTagList).
// Data dipakai bersama dengan select Collection di hero.
const PropertyFormSelectTag = (props: any) => {
    const { tagList } = usePropertyTagList()

    return (
        <SelectOptionGeneral
            name={props.name || 'tagId'}
            className={joinClassNameHelper(
                PROPERTY_FILTER_SELECT_CLASS,
                props?.classNameSelect,
                props?.className,
            )}
            placeholder="Collection: All"
            options={[{ value: '', label: 'All' }, ...tagList]}
            {...propertyFilterSelectProps('Collection')}
        />
    )
}

export default PropertyFormSelectTag
