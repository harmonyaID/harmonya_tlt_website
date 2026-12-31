'use client'

import Image from 'next/image'
import Link from 'next/link'
import LogoWhite from '@/asset/image/navbar/logo-white.svg'
import IconIG from '@/asset/image/footer/footer-icon-ig.svg'
import IconFB from '@/asset/image/footer/footer-icon-fb.svg'
import IconTiktok from '@/asset/image/footer/footer-icon-tiktok.svg'
import IconYoutube from '@/asset/image/footer/footer-icon-youtube.svg'
import { HOME_PATH } from '@/config/pagePath.config'
import WhatsAppChat from '@/component/general/WhatsappChat'
import useWebInformation from '@/hook/useWebInformation.hook'
import useMenuFooter from '@/hook/useMenuFooter.hook'

const isExternalUrl = (url: string = '') => /^(https?:)?\/\//i.test(url)

// Jumlah kolom placeholder selama menu dimuat, supaya layout tidak loncat
const PLACEHOLDER_COLUMNS = 2

const FooterMenuLink = ({
    url,
    label,
    className,
}: {
    url: string
    label: string
    className: string
}) =>
    isExternalUrl(url) ? (
        <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className={className}>
            {label}
        </a>
    ) : (
        <Link href={url} className={className}>
            {label}
        </Link>
    )

const iconMap = {
    youtube: IconYoutube,
    instagram: IconIG,
    facebook: IconFB,
    tiktok: IconTiktok,
}

const FooterLayout = () => {
    const { __webInformation } = useWebInformation()

    const { columns: menuColumns, isLoaded: isMenuLoaded } = useMenuFooter()

    return (
        <>
            <section className="footer bg-grey-500 text-white">
                <div className="w-100 section-space-small border-bottom">
                    <div className="container px-lg-5">
                        <div className="w-100 text-center pb-5">
                            <Link href={HOME_PATH} className="">
                                <Image
                                    src={LogoWhite}
                                    alt="the lembongan bali"
                                    width="260"
                                />
                            </Link>
                        </div>

                        <div className="row gx-5 gy-3">
                            <div className="col-lg">
                                <p className="fs-20 mb-0">OUR OFFICE</p>
                                <p className="fs-16">
                                    {__webInformation?.phones?.[0]?.phone}
                                </p>

                                <p className="fs-14 mb-0">
                                    {__webInformation?.address}
                                </p>
                            </div>

                            {/*<div className="col-lg-6">*/}
                            {/*    <div className="row justify-content-center">*/}
                            {/*        */}
                            {/*    </div>*/}
                            {/*</div>*/}

                            {isMenuLoaded
                                ? menuColumns.map((column, colIdx) => (
                                      <div
                                          className="col-lg"
                                          key={column.id ?? colIdx}>
                                          <ul className="list-unstyled list-group gap-2">
                                              {column.links.map((link: any) => (
                                                  <li key={link.id}>
                                                      <FooterMenuLink
                                                          url={link.menuUrl}
                                                          label={link.menuLabel}
                                                          className={`text-white text-uppercase${colIdx === 0 ? ' font-tt-drugs' : ''}`}
                                                      />
                                                  </li>
                                              ))}
                                          </ul>
                                      </div>
                                  ))
                                : Array.from({
                                      length: PLACEHOLDER_COLUMNS,
                                  }).map((_, idx) => (
                                      <div
                                          className="col-lg"
                                          aria-hidden="true"
                                          key={`placeholder-${idx}`}
                                      />
                                  ))}

                            <div className="col-lg">
                                <div className="vstack gap-3">
                                    {__webInformation?.emails?.map(
                                        (mail, idx) => (
                                            <div
                                                className="vstack gap-1"
                                                key={idx}>
                                                <p className="mb-0 fs-16 text-uppercase">
                                                    {mail.title}
                                                </p>
                                                <p className="mb-0">
                                                    <a
                                                        href={`mailto:${mail.email}`}
                                                        className="text-white text-nowrap fs-14">
                                                        {mail.email}
                                                    </a>
                                                </p>
                                            </div>
                                        ),
                                    )}
                                </div>
                            </div>

                            <div className="col-lg-auto">
                                <p className="fs-16">CONNECT WITH US</p>

                                <div className="hstack flex-wrap gap-3">
                                    {__webInformation?.socialMedia?.map(
                                        (social, idx) => (
                                            <Link
                                                target="_blank"
                                                href={social.link}
                                                className=""
                                                key={idx}>
                                                <Image
                                                    src={iconMap[social.icon]}
                                                    alt={social.name}
                                                />
                                            </Link>
                                        ),
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="container py-4">
                    <div className="hstack flex-wrap justify-content-between gap-4">
                        <div className="">
                            <p className="fs-14 mb-0">
                                Copyright © 2026 The Lembongan Traveller
                            </p>
                        </div>
                        <div className="">
                            <p className="fs-14 text-lg-end mb-0">
                                Website Development By Harmonya Indonesia |
                                Photography By Salty Wings
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <WhatsAppChat defaultMessage="Hello! I am interested in your services." />
        </>
    )
}

export default FooterLayout
