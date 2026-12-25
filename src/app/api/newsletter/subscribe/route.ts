// POST /api/newsletter/subscribe { email, contactNote }
// `contactNote` is a honeypot: hidden from visitors, only bots fill it.
import { NextResponse } from 'next/server'
import {
    MailchimpConfigError,
    MailchimpInvalidEmailError,
    subscribeNewsletter,
} from '@/service/api/mailchimp/server/mailchimpServer.api'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const invalidEmail = () =>
    NextResponse.json(
        { message: 'Please enter a valid email address.' },
        { status: 400 },
    )

export const POST = async (request: Request) => {
    const body = await request.json().catch(() => null)

    if (body?.contactNote) return NextResponse.json({ success: true })

    const email = typeof body?.email === 'string' ? body.email.trim() : ''
    if (email.length > 254 || !EMAIL_PATTERN.test(email)) return invalidEmail()

    try {
        const { needsConfirmation } = await subscribeNewsletter(email)
        return NextResponse.json({ success: true, needsConfirmation })
    } catch (err: any) {
        if (err instanceof MailchimpInvalidEmailError) return invalidEmail()

        console.error('Newsletter subscribe error:', err?.message)

        if (err instanceof MailchimpConfigError)
            return NextResponse.json(
                { message: 'Newsletter signup is not available yet.' },
                { status: 503 },
            )

        return NextResponse.json(
            { message: 'Something went wrong. Please try again later.' },
            { status: 502 },
        )
    }
}
