// Tag pada card experience / area: maksimal `max` tag, sisanya diringkas
// jadi satu badge "N+" (mis. 5 tag -> 3 tag + "2+"), sama seperti card
// property (PropertyTagList).
const BADGE_CLASS = 'badge fs-14 width-fit-content rounded-pill fw-300 px-3 mb-2'
const BADGE_STYLE = {
    background: '#EBF7F6',
    border: '1px solid #98C9C9',
    color: '#555555',
}

const ExpTagList = ({
    tags = [],
    max = 3,
    className = 'hstack gap-2 flex-wrap',
}: {
    tags?: any[]
    max?: number
    className?: string
}) => {
    const list = (tags || []).filter((tag) => tag?.name)
    const shown = list.slice(0, max)
    const rest = list.slice(max)

    return (
        <div className={className}>
            {shown.map((tag, idx) => (
                <div key={idx} className={BADGE_CLASS} style={BADGE_STYLE}>
                    {tag.name}
                </div>
            ))}
            {rest.length ? (
                <div
                    className={BADGE_CLASS}
                    style={BADGE_STYLE}
                    title={rest.map((tag) => tag.name).join(', ')}>
                    {rest.length}+
                </div>
            ) : null}
        </div>
    )
}

export default ExpTagList
