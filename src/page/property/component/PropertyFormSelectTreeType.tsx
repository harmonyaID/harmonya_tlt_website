'use client'
import usePropertyTypeList from '@/page/property/hook/usePropertyTypeList'
import SelectOptionGeneral from '@/common/dataForm/SelectOptionGeneral'
import joinClassNameHelper from '@/helper/joinClassName.helper'
import {
    PROPERTY_FILTER_SELECT_CLASS,
    propertyFilterSelectProps,
} from '@/page/property/component/propertyFilterSelect.config'

// Filter Type di list (property type, lihat usePropertyTypeList)
const PropertyFormSelectTreeType = (props: any) => {
    const { typeList } = usePropertyTypeList()

    return (
        <SelectOptionGeneral
            name={props.name || 'typeId'}
            className={joinClassNameHelper(
                PROPERTY_FILTER_SELECT_CLASS,
                props?.classNameSelect,
                props?.className,
            )}
            placeholder="Property type: All"
            options={[{ value: '', label: 'All' }, ...typeList]}
            {...propertyFilterSelectProps('Property type')}
        />
    )
}

export default PropertyFormSelectTreeType
