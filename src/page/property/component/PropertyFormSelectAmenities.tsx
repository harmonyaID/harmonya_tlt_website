import usePropertyAmenities from '@/page/property/hook/usePropertyAmenitiesList'
import SelectOptionGeneral from '@/common/dataForm/SelectOptionGeneral'
import joinClassNameHelper from '@/helper/joinClassName.helper'
import {
    PROPERTY_FILTER_SELECT_CLASS,
    propertyFilterSelectProps,
} from '@/page/property/component/propertyFilterSelect.config'

const PropertyFormSelectAmenities = (props: any) => {
    const { amenitiesList } = usePropertyAmenities()

    return (
        <SelectOptionGeneral
            name={props.name || 'amenitiesId'}
            className={joinClassNameHelper(
                PROPERTY_FILTER_SELECT_CLASS,
                props?.classNameSelect,
                props?.className,
            )}
            placeholder="Amenities: All"
            options={[
                { value: '', label: 'All' },
                ...amenitiesList.map((vm) => ({
                    value: vm.value,
                    label: vm.label,
                })),
            ]}
            {...propertyFilterSelectProps('Amenities')}
        />
    )
}

export default PropertyFormSelectAmenities
