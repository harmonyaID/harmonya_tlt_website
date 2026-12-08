import { ReactNode } from 'react'
import '@/asset/theme/theme.scss'
import Script from 'next/script'
import { Nunito_Sans } from 'next/font/google'

import RootClientProviders from '@/component/layout/RootClientProvider.layout'

const GTM_ID = 'GTM-XXXXXXX'

const nunitoSans = Nunito_Sans({
    subsets: ['latin'],
    weight: ['300', '400', '600', '700'],
    display: 'swap',
    variable: '--font-nunito-sans',
})

export default function RootLayout({
    children,
}: Readonly<{
    children: ReactNode
}>) {
    return (
        <html lang="en" className={nunitoSans.variable}>
            <head>
                <link rel="icon" href="/favicon-tlt.png" sizes="any" />
            </head>
            <body>
                <Script id="gtm-init" strategy="afterInteractive">
                    {`
                        window.dataLayer = window.dataLayer || [];

                        (function(w,d,s,l,i) {
                            w[l].push({
                                'gtm.start': new Date().getTime(),
                                event: 'gtm.js'
                            });

                            var f = d.getElementsByTagName(s)[0],
                                j = d.createElement(s),
                                dl = l !== 'dataLayer' ? '&l=' + l : '';

                            j.async = true;
                            j.src =
                                'https://www.googletagmanager.com/gtm.js?id='
                                + i + dl;

                            f.parentNode.insertBefore(j, f);
                        })(
                            window,
                            document,
                            'script',
                            'dataLayer',
                            '${GTM_ID}'
                        );
                    `}
                </Script>

                <noscript>
                    <iframe
                        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
                        height="0"
                        width="0"
                        style={{
                            display: 'none',
                            visibility: 'hidden',
                        }}
                    />
                </noscript>

                <RootClientProviders>{children}</RootClientProviders>
            </body>
        </html>
    )
}
