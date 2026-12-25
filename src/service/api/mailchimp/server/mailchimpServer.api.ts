// =====================================================================
// Mailchimp Marketing API - SERVER ONLY (uses the secret API key).
// Never import this file from a client component.
// =====================================================================
import { createHash } from 'crypto'

const TIMEOUT = 10000

const PLACEHOLDERS = ['your-api-key', 'usXX', 'your-audience-id']

export class MailchimpConfigError extends Error {}

export class MailchimpInvalidEmailError extends Error {}

const getConfig = () => {
    const apiKey = process.env.MAILCHIMP_API_KEY || ''
    const serverPrefix = process.env.MAILCHIMP_SERVER_PREFIX || ''
    const audienceId = process.env.MAILCHIMP_AUDIENCE_ID || ''

    if (
        [apiKey, serverPrefix, audienceId].some(
            (value) => !value || PLACEHOLDERS.includes(value),
        )
    )
        throw new MailchimpConfigError('Mailchimp env is not configured')

    return { apiKey, serverPrefix, audienceId }
}

// New contacts: MAILCHIMP_DOUBLE_OPT_IN=false subscribes them immediately, any
// other value creates them as `pending` (Mailchimp sends a confirmation email).
// Active subscribers are left unchanged; unsubscribed / archived contacts
// always have to confirm again.
// Returns whether the contact still has to confirm.
export const subscribeNewsletter = async (email: string) => {
    const { apiKey, serverPrefix, audienceId } = getConfig()
    const statusIfNew =
        process.env.MAILCHIMP_DOUBLE_OPT_IN?.trim().toLowerCase() === 'false'
            ? 'subscribed'
            : 'pending'

    // Mailchimp identifies a contact by the MD5 of its lowercase email
    const hash = createHash('md5').update(email.toLowerCase()).digest('hex')
    const url = `https://${serverPrefix}.api.mailchimp.com/3.0/lists/${audienceId}/members/${hash}`
    const signal = AbortSignal.timeout(TIMEOUT) // shared by both requests

    const putMember = async (others: { status?: string } = {}) => {
        const res = await fetch(url, {
            method: 'PUT',
            cache: 'no-store',
            signal,
            headers: {
                Authorization: `Bearer ${apiKey}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email_address: email,
                status_if_new: statusIfNew,
                ...others,
            }),
        })
        const data = await res.json().catch(() => null)

        if (!res.ok) {
            if (/fake or invalid/i.test(data?.detail || ''))
                throw new MailchimpInvalidEmailError('Email rejected')

            // `detail` may contain the email address, so it is not included
            throw new Error(
                `Mailchimp ${res.status} ${data?.title || 'Unknown error'}`,
            )
        }

        return data
    }

    const member = await putMember()

    if (member?.status === 'subscribed') return { needsConfirmation: false }

    if (member?.status !== 'pending') await putMember({ status: 'pending' })

    return { needsConfirmation: true }
}
