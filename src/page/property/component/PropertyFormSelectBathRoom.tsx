import SelectOptionGeneral from '@/common/dataForm/SelectOptionGeneral'
import joinClassNameHelper from '@/helper/joinClassName.helper'
import {
    PROPERTY_FILTER_SELECT_CLASS,
    propertyFilterSelectProps,
} from '@/page/property/component/propertyFilterSelect.config'

const PropertyFormSelectBathRoom = (props: any) => {
    const count = Array.from({ length: 8 }, (_, i) => i + 1)

    return (
        <SelectOptionGeneral
            name={props.name || 'bathroom'}
            className={joinClassNameHelper(
                PROPERTY_FILTER_SELECT_CLASS,
                props?.classNameSelect,
                props?.className,
            )}
            placeholder="Bathroom: All"
            options={[
                { value: '', label: 'All' },
                ...count.map((vm) => ({
                    value: String(vm),
                    label: String(vm),
                })),
            ]}
            {...propertyFilterSelectProps('Bathroom')}
        />
    )
}

export default PropertyFormSelectBathRoom
