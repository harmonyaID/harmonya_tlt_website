'use client'
import { useCallback, useState } from 'react'
import ValidImage from '@/component/general/ValidImage'
import ImageZoomModal from '@/component/general/ImageZoomModal'

// Floor plan tampil utuh (tidak dipotong): lebar penuh kolom, tinggi
// mengikuti rasio gambar. Denah yang sangat tinggi dibatasi max-height
// lalu di-"contain"; klik gambar -> modal yang bisa zoom in/out.
const PropertyFloorPlan = ({
    src,
    alt = 'The Lembongan',
}: {
    src: string
    alt?: string
}) => {
    const [isOpen, setIsOpen] = useState(false)
    const _close = useCallback(() => setIsOpen(false), [])

    return (
        <>
            <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="property-floor-plan d-block w-100 p-0 border-0 bg-light"
                aria-label="Open floor plan">
                <ValidImage
                    src={src}
                    alt={alt}
                    // ukuran awal (rasio sementara) agar lazy-load terpicu;
                    // setelah termuat, h-auto mengikuti rasio asli gambar
                    width={1600}
                    height={1000}
                    sizes="(max-width: 991px) 100vw, 60vw"
                    className="d-block w-100 h-auto mx-auto"
                    style={{ maxHeight: 720, objectFit: 'contain' }}
                />
            </button>

            <ImageZoomModal
                isOpen={isOpen}
                onClose={_close}
                src={src}
                alt={alt}
                title={`Floor Plan · ${alt}`}
            />
        </>
    )
}

export default PropertyFloorPlan
