'use client'

import Image from 'next/image'
import { BtnPrimary } from '@/component/general/Button'
import { IconSvgMailWhite } from '@/component/general/IconSvg'
import { imgLandscapeConfig } from '@/config/urlImage.config'
import useNewsletterFormHook from '@/component/layout/hook/useNewsletterForm.hook'
import BackgroundSection from '@/asset/image/footer/footer-banner.jpg'

const FooterNewsLatterStatic = () => {
    const { formRequest, isLoading, _handleChange, _handleSubmit } =
        useNewsletterFormHook()

    return (
        <section className="position-relative overflow-hidden">
            <div className="position-absolute banner-image overflow-hidden">
                <Image
                    fill
                    src={imgLandscapeConfig(BackgroundSection)}
                    className="object-fit-cover"
                    alt="lembongan bali"
                />
            </div>

            <div className="section-space-small container position-relative z-1">
                <div className="row justify-content-center">
                    <div className="col-lg-6 text-center text-white">
                        <p className="h2 mb-2 font-tt-drugs">INSIDER TIPS</p>
                        <p className="fs-16 pb-3">
                            Travel tips, island news and special offers
                            delivered to your inbox.
                        </p>

                        <form
                            className="hstack gap-3 align-items-center pt-3"
                            onSubmit={_handleSubmit}>
                            {/* Honeypot: hidden from visitors, bots fill it */}
                            <input
                                type="text"
                                name="contactNote"
                                className="d-none"
                                tabIndex={-1}
                                autoComplete="off"
                                aria-hidden="true"
                                value={formRequest.contactNote}
                                onChange={(e) =>
                                    _handleChange('contactNote', e.target.value)
                                }
                            />

                            <div className="position-relative col">
                                <div className="input-group rounded-pill wp-input-newsLatter">
                                    <span
                                        className="input-group-text"
                                        id="basic-addon1">
                                        <IconSvgMailWhite />
                                    </span>
                                    <input
                                        type="email"
                                        id="newlater-email"
                                        className="form-control"
                                        placeholder="EMAIL"
                                        name="email"
                                        aria-label="Email address"
                                        autoComplete="email"
                                        required
                                        value={formRequest.email}
                                        onChange={(e) =>
                                            _handleChange(
                                                'email',
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                            </div>
                            <BtnPrimary
                                type="submit"
                                className="rounded-pill"
                                isDisabled={isLoading}
                                isLoading={isLoading}>
                                SUBSCRIBE
                            </BtnPrimary>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default FooterNewsLatterStatic
