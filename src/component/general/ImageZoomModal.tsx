'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import { X, ZoomIn, ZoomOut, Maximize } from 'feather-icons-react'
import CreatePortalLayout from '@/component/layout/CreatePortal.layout'
import Image from 'next/image'
import joinClassNameHelper from '@/helper/joinClassName.helper'

const MIN_SCALE = 1
const MAX_SCALE = 5
const STEP = 1.5 // faktor per klik tombol +/-
const WHEEL_STEP = 1.15 // faktor per putaran scroll

type Point = { x: number; y: number }

const clamp = (value: number, min: number, max: number) =>
    Math.min(Math.max(value, min), max)

/**
 * Modal gambar yang bisa di-zoom:
 * - tombol + / - / reset, scroll mouse, double click (zoom ke titik itu)
 * - geser (drag) untuk pan saat ter-zoom, pinch 2 jari di layar sentuh
 * - Esc / tombol X / klik area kosong (saat tidak ter-zoom) untuk tutup
 */
const ImageZoomModal = ({
    isOpen,
    onClose,
    src,
    alt = 'The Lembongan Traveller',
    title = '',
}: {
    isOpen: boolean
    onClose: () => void
    src: string
    alt?: string
    title?: string
}) => {
    const stageRef = useRef<HTMLDivElement>(null)
    const imageRef = useRef<HTMLImageElement>(null)

    const [view, setView] = useState({ scale: 1, x: 0, y: 0 })
    const [isDragging, setIsDragging] = useState(false)

    // pointer aktif (mouse / jari) untuk pan & pinch
    const pointers = useRef(new Map<number, Point>())
    const lastPan = useRef<Point | null>(null)
    const lastPinch = useRef<number | null>(null)
    const moved = useRef(false)

    // batasi pan agar gambar tidak keluar dari layar
    const limit = useCallback((scale: number, x: number, y: number) => {
        const stage = stageRef.current
        const image = imageRef.current
        if (!stage || !image) return { scale, x, y }

        const maxX = Math.max(
            0,
            (image.offsetWidth * scale - stage.clientWidth) / 2,
        )
        const maxY = Math.max(
            0,
            (image.offsetHeight * scale - stage.clientHeight) / 2,
        )
        return {
            scale,
            x: clamp(x, -maxX, maxX),
            y: clamp(y, -maxY, maxY),
        }
    }, [])

    // zoom dengan titik `origin` (koordinat layar) tetap di tempat
    const zoomTo = useCallback(
        (nextScale: number, origin?: Point) => {
            setView((prev) => {
                const scale = clamp(nextScale, MIN_SCALE, MAX_SCALE)
                if (scale === MIN_SCALE) return { scale, x: 0, y: 0 }

                const stage = stageRef.current
                if (!stage || !origin) {
                    const ratio = scale / prev.scale
                    return limit(scale, prev.x * ratio, prev.y * ratio)
                }

                const rect = stage.getBoundingClientRect()
                const px = origin.x - (rect.left + rect.width / 2)
                const py = origin.y - (rect.top + rect.height / 2)
                const ratio = scale / prev.scale
                return limit(
                    scale,
                    px - (px - prev.x) * ratio,
                    py - (py - prev.y) * ratio,
                )
            })
        },
        [limit],
    )

    const reset = () => setView({ scale: 1, x: 0, y: 0 })

    // buka -> mulai dari 100%; kunci scroll body + Esc untuk tutup
    useEffect(() => {
        if (!isOpen) return

        const prevOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'

        const handleKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose()
            if (e.key === '+' || e.key === '=')
                setView((p) =>
                    limit(clamp(p.scale * STEP, 1, MAX_SCALE), p.x, p.y),
                )
            if (e.key === '-')
                setView((p) => {
                    const s = clamp(p.scale / STEP, MIN_SCALE, MAX_SCALE)
                    return s === MIN_SCALE
                        ? { scale: s, x: 0, y: 0 }
                        : limit(s, p.x, p.y)
                })
        }

        window.addEventListener('keydown', handleKey)
        return () => {
            document.body.style.overflow = prevOverflow
            window.removeEventListener('keydown', handleKey)
            setView({ scale: 1, x: 0, y: 0 })
        }
    }, [isOpen, onClose, limit])

    // wheel harus non-passive agar halaman tidak ikut scroll
    useEffect(() => {
        const stage = stageRef.current
        if (!stage || !isOpen) return

        const handleWheel = (e: WheelEvent) => {
            e.preventDefault()
            setView((prev) => {
                const factor = e.deltaY < 0 ? WHEEL_STEP : 1 / WHEEL_STEP
                const scale = clamp(prev.scale * factor, MIN_SCALE, MAX_SCALE)
                if (scale === MIN_SCALE) return { scale, x: 0, y: 0 }

                const rect = stage.getBoundingClientRect()
                const px = e.clientX - (rect.left + rect.width / 2)
                const py = e.clientY - (rect.top + rect.height / 2)
                const ratio = scale / prev.scale
                return limit(
                    scale,
                    px - (px - prev.x) * ratio,
                    py - (py - prev.y) * ratio,
                )
            })
        }

        stage.addEventListener('wheel', handleWheel, { passive: false })
        return () => stage.removeEventListener('wheel', handleWheel)
    }, [isOpen, limit])

    const distance = () => {
        const [a, b] = Array.from(pointers.current.values())
        return Math.hypot(a.x - b.x, a.y - b.y)
    }

    const center = (): Point => {
        const [a, b] = Array.from(pointers.current.values())
        return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }
    }

    const handlePointerDown = (e: React.PointerEvent) => {
        // capture agar drag tetap jalan walau pointer keluar area stage
        try {
            e.currentTarget.setPointerCapture(e.pointerId)
        } catch {}
        pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
        moved.current = false

        if (pointers.current.size === 2) {
            lastPinch.current = distance()
            lastPan.current = null
        } else {
            lastPan.current = { x: e.clientX, y: e.clientY }
            setIsDragging(true)
        }
    }

    const handlePointerMove = (e: React.PointerEvent) => {
        if (!pointers.current.has(e.pointerId)) return
        pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })

        // pinch 2 jari
        if (pointers.current.size === 2 && lastPinch.current) {
            const dist = distance()
            const ratio = dist / lastPinch.current
            // titik tengah diambil sekarang: saat updater jalan, jari
            // bisa saja sudah diangkat
            const c = center()
            lastPinch.current = dist
            moved.current = true
            setView((prev) => {
                const scale = clamp(prev.scale * ratio, MIN_SCALE, MAX_SCALE)
                if (scale === MIN_SCALE) return { scale, x: 0, y: 0 }
                const stage = stageRef.current
                if (!stage) return prev
                const rect = stage.getBoundingClientRect()
                const px = c.x - (rect.left + rect.width / 2)
                const py = c.y - (rect.top + rect.height / 2)
                const r = scale / prev.scale
                return limit(
                    scale,
                    px - (px - prev.x) * r,
                    py - (py - prev.y) * r,
                )
            })
            return
        }

        // pan 1 pointer
        if (lastPan.current) {
            const dx = e.clientX - lastPan.current.x
            const dy = e.clientY - lastPan.current.y
            if (Math.abs(dx) + Math.abs(dy) > 2) moved.current = true
            lastPan.current = { x: e.clientX, y: e.clientY }
            setView((prev) =>
                prev.scale === 1
                    ? prev
                    : limit(prev.scale, prev.x + dx, prev.y + dy),
            )
        }
    }

    const handlePointerUp = (e: React.PointerEvent) => {
        pointers.current.delete(e.pointerId)
        if (pointers.current.size < 2) lastPinch.current = null

        const rest = Array.from(pointers.current.values())[0]
        lastPan.current = rest ? { ...rest } : null
        if (!pointers.current.size) setIsDragging(false)
    }

    // klik area kosong saat tidak ter-zoom -> tutup modal
    const handleStageClick = (e: React.MouseEvent) => {
        if (moved.current) return
        if (e.target === e.currentTarget && view.scale === 1) onClose()
    }

    const handleDoubleClick = (e: React.MouseEvent) => {
        if (view.scale > 1) reset()
        else zoomTo(2.5, { x: e.clientX, y: e.clientY })
    }

    const percent = Math.round(view.scale * 100)

    return (
        <CreatePortalLayout>
            <div
                className={joinClassNameHelper('image-zoom-modal', {
                    show: isOpen,
                })}
                role="dialog"
                aria-modal="true"
                aria-hidden={!isOpen}
                aria-label={title || alt}>
                <div className="image-zoom-modal__toolbar">
                    <p className="image-zoom-modal__title mb-0 text-truncate">
                        {title}
                    </p>

                    <div className="hstack gap-1">
                        <button
                            type="button"
                            className="image-zoom-modal__btn"
                            onClick={() => zoomTo(view.scale / STEP)}
                            disabled={view.scale <= MIN_SCALE}
                            aria-label="Zoom out">
                            <ZoomOut size={20} />
                        </button>
                        <span className="image-zoom-modal__percent">
                            {percent}%
                        </span>
                        <button
                            type="button"
                            className="image-zoom-modal__btn"
                            onClick={() => zoomTo(view.scale * STEP)}
                            disabled={view.scale >= MAX_SCALE}
                            aria-label="Zoom in">
                            <ZoomIn size={20} />
                        </button>
                        <button
                            type="button"
                            className="image-zoom-modal__btn"
                            onClick={reset}
                            disabled={view.scale === 1}
                            aria-label="Reset zoom">
                            <Maximize size={18} />
                        </button>
                        <button
                            type="button"
                            className="image-zoom-modal__btn ms-2"
                            onClick={onClose}
                            aria-label="Close">
                            <X size={22} />
                        </button>
                    </div>
                </div>

                <div
                    ref={stageRef}
                    className={joinClassNameHelper('image-zoom-modal__stage', {
                        'is-zoomed': view.scale > 1,
                        'is-dragging': isDragging && view.scale > 1,
                    })}
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    onPointerCancel={handlePointerUp}
                    onClick={handleStageClick}
                    onDoubleClick={handleDoubleClick}>
                    {isOpen && src ? (
                        <Image
                            ref={imageRef}
                            src={src}
                            alt={alt}
                            width={1600}
                            height={1000}
                            // ukuran asli agar tetap tajam saat di-zoom
                            unoptimized
                            draggable={false}
                            className="image-zoom-modal__image"
                            style={{
                                transform: `translate3d(${view.x}px, ${view.y}px, 0) scale(${view.scale})`,
                            }}
                        />
                    ) : null}
                </div>

                <p className="image-zoom-modal__hint mb-0">
                    Scroll, pinch or double-click to zoom · drag to move
                </p>
            </div>
        </CreatePortalLayout>
    )
}

export default ImageZoomModal
