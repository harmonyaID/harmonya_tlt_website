'use client'

import { useEffect, useId, useState } from 'react'
import { createPortal } from 'react-dom'
import {
    EmailIcon,
    FacebookIcon,
    TwitterIcon,
    WhatsappIcon,
} from 'next-share'
import { BtnPrimary } from '@/component/general/Button'
import {
    IconMail,
    IconShare,
} from '@/page/propertyVariant/component/PropertyVariantIcons'
import actionModal from '@/helper/base/actionModal.helper'

// id section form inquiry di bawah halaman (PropertyFormInquiry)
export const PROPERTY_INQUIRY_SECTION_ID = 'property-inquiry'

const enc = encodeURIComponent

// Tombol SHARE (modal pilihan tujuan share) + ASK QUESTION (scroll ke form
// inquiry) di card booking property
const PropertyBookingActions = ({ title = '' }: { title?: string }) => {
    const modalId =
        'modal-property-share-' + useId().replace(/[^a-zA-Z0-9]/g, '')
    const [isMounted, setIsMounted] = useState(false)
    const [url, setUrl] = useState('')
    const [isCopied, setIsCopied] = useState(false)

    // modal dirender ke <body> supaya tidak terpotong / tertutup card booking
    useEffect(() => {
        const timer = setTimeout(() => setIsMounted(true), 0)
        return () => clearTimeout(timer)
    }, [])

    const _handleShare = () => {
        setUrl(window.location.href)
        setIsCopied(false)
        actionModal(modalId)
    }

    const _handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(url)
        } catch {
            // browser lama / tanpa izin clipboard
            const input = document.createElement('input')
            input.value = url
            document.body.appendChild(input)
            input.select()
            document.execCommand('copy')
            input.remove()
        }
        setIsCopied(true)
        setTimeout(() => setIsCopied(false), 2000)
    }

    const _handleAsk = () => {
        const section = document.getElementById(PROPERTY_INQUIRY_SECTION_ID)
        if (!section) return

        section.scrollIntoView({ behavior: 'smooth', block: 'start' })
        // setelah scroll selesai -> langsung siap mengetik
        setTimeout(() => {
            section
                .querySelector<HTMLElement>('input, textarea')
                ?.focus({ preventScroll: true })
        }, 700)
    }

    const text = title ? `${title} - The Lembongan Traveller` : ''
    const options = [
        {
            label: 'WhatsApp',
            href: `https://wa.me/?text=${enc((text ? text + ' ' : '') + url)}`,
            icon: <WhatsappIcon size={44} round />,
        },
        {
            label: 'Facebook',
            href: `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`,
            icon: <FacebookIcon size={44} round />,
        },
        {
            label: 'X',
            href: `https://twitter.com/intent/tweet?url=${enc(url)}&text=${enc(text)}`,
            icon: <TwitterIcon size={44} round />,
        },
        {
            label: 'Email',
            href: `mailto:?subject=${enc(text)}&body=${enc(url)}`,
            icon: <EmailIcon size={44} round />,
        },
    ]

    return (
        <>
            <div className="property-booking-actions">
                <BtnPrimary
                    type="button"
                    handle={_handleShare}
                    className="rounded-pill text-uppercase">
                    <span className="hstack gap-2 align-items-center justify-content-center">
                        <span>Share</span>
                        <IconShare />
                    </span>
                </BtnPrimary>
                <BtnPrimary
                    type="button"
                    handle={_handleAsk}
                    isOutline
                    className="rounded-pill text-uppercase">
                    <span className="hstack gap-2 align-items-center justify-content-center">
                        <IconMail />
                        <span>Ask Question</span>
                    </span>
                </BtnPrimary>
            </div>

            {isMounted
                ? createPortal(
                      <div
                          className="modal fade modal-property-share"
                          id={modalId}
                          tabIndex={-1}
                          aria-labelledby={modalId + '-title'}
                          aria-hidden="true">
                          <div className="modal-dialog modal-dialog-centered">
                              <div className="modal-content border-0 rounded-4">
                                  <div className="modal-header border-0 pb-0">
                                      <p
                                          id={modalId + '-title'}
                                          className="modal-title fs-20 font-tt-drugs text-uppercase text-grey-200 mb-0">
                                          Share this property
                                      </p>
                                      <button
                                          type="button"
                                          className="btn-close"
                                          data-bs-dismiss="modal"
                                          aria-label="Close"
                                      />
                                  </div>
                                  <div className="modal-body pt-2">
                                      {title ? (
                                          <p className="fs-14 text-grey-300 mb-4">
                                              {title}
                                          </p>
                                      ) : null}

                                      <div className="modal-property-share__list">
                                          {options.map((option) => (
                                              <a
                                                  key={option.label}
                                                  href={option.href}
                                                  target="_blank"
                                                  rel="noopener noreferrer"
                                                  className="modal-property-share__item">
                                                  {option.icon}
                                                  <span>{option.label}</span>
                                              </a>
                                          ))}
                                      </div>

                                      <div className="modal-property-share__copy">
                                          <span className="modal-property-share__url">
                                              {url}
                                          </span>
                                          <button
                                              type="button"
                                              onClick={_handleCopy}
                                              className="btn btn-primary btn-sm rounded-pill text-uppercase px-3">
                                              {isCopied
                                                  ? 'Copied'
                                                  : 'Copy Link'}
                                          </button>
                                      </div>
                                  </div>
                              </div>
                          </div>
                      </div>,
                      document.body,
                  )
                : null}
        </>
    )
}

export default PropertyBookingActions
