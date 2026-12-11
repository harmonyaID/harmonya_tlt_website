'use client'
import usePropertyTypeList from '@/page/property/hook/usePropertyTypeList'
import SelectOptionGeneral from '@/common/dataForm/SelectOptionGeneral'
import joinClassNameHelper from '@/helper/joinClassName.helper'

// Filter Type di list (property type, lihat usePropertyTypeList)
const PropertyFormSelectTreeType = (props: any) => {
    const { typeList } = usePropertyTypeList()

    return (
        <SelectOptionGeneral
            name={props.name || 'typeId'}
            className={joinClassNameHelper(
                'rounded-pill',
                props?.classNameSelect,
                props?.className,
            )}
            placeholder="Type"
            options={[{ value: '', label: 'Type All' }, ...typeList]}
        />
    )
}

export default PropertyFormSelectTreeType
