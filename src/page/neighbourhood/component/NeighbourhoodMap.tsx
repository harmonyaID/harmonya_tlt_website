'use client'
import { useCallback, useState } from 'react'
import { ZoomIn } from 'feather-icons-react'
import ValidImage from '@/component/general/ValidImage'
import ImageZoomModal from '@/component/general/ImageZoomModal'

// Peta selalu tampil utuh selebar layar (tinggi mengikuti rasio peta).
// Di layar kecil label peta sulit dibaca, jadi klik peta -> modal zoom.
const NeighbourhoodMap = ({
    src,
    title = 'Map',
}: {
    src: string
    title?: string
}) => {
    const [isOpen, setIsOpen] = useState(false)
    const _close = useCallback(() => setIsOpen(false), [])

    return (
        <>
            <button
                type="button"
                className="neighbourhood-map"
                onClick={() => setIsOpen(true)}
                aria-label={`Open map: ${title}`}>
                <ValidImage
                    alt={`${title} map`}
                    src={src}
                    fill
                    sizes="100vw"
                    className="object-fit-cover"
                />
            </button>
            <p className="d-lg-none hstack justify-content-center gap-2 fs-14 text-grey-500 mt-2 mb-0">
                <ZoomIn size={14} /> Tap the map to zoom
            </p>

            <ImageZoomModal
                isOpen={isOpen}
                onClose={_close}
                src={src}
                alt={`${title} map`}
                title={title}
            />
        </>
    )
}

export default NeighbourhoodMap
