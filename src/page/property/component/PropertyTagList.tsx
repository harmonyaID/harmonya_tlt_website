import { BadgeTag } from '@/component/general/Badge'

// Tag pada card property: maksimal `max` tag, sisanya diringkas jadi
// satu badge "N+" (mis. 5 tag -> 3 tag + "2+").
const PropertyTagList = ({
    tags = [],
    max = 3,
}: {
    tags?: any[]
    max?: number
}) => {
    const list = (tags || []).filter((tag) => tag?.name)
    const shown = list.slice(0, max)
    const rest = list.slice(max)

    return (
        <div className="hstack gap-2 flex-wrap">
            {shown.map((tag, idx) => (
                <BadgeTag key={idx}>{tag.name}</BadgeTag>
            ))}
            {rest.length ? (
                <span title={rest.map((tag) => tag.name).join(', ')}>
                    <BadgeTag>{rest.length}+</BadgeTag>
                </span>
            ) : null}
        </div>
    )
}

export default PropertyTagList
