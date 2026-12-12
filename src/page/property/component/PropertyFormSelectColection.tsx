import usePropertyTagList from '@/page/property/hook/usePropertyTagList'
import SelectOptionGeneral from '@/common/dataForm/SelectOptionGeneral'
import joinClassNameHelper from '@/helper/joinClassName.helper'

// Collection di hero = property tag (SrvPropertyTag)
const PropertyFormSelectTreeOption = (props: any) => {
    const { tagList } = usePropertyTagList()

    return (
        <SelectOptionGeneral
            name={props.name || 'tagId'}
            className={joinClassNameHelper(
                props?.classNameSelect,
                props?.className,
            )}
            placeholder={props.placeholder || 'Type'}
            options={[
                { value: '', label: props.placeholder || 'Type All' },
                ...tagList.map((vm) => ({
                    value: vm.value,
                    label: vm.label,
                })),
            ]}
        />
    )
}

export default PropertyFormSelectTreeOption
