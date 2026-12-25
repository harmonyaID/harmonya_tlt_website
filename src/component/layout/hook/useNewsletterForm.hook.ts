'use client'

import { SyntheticEvent, useState } from 'react'
import { post } from '@/service/api/@config/configAxios'
import notify from '@/helper/base/notify.helper'

const initForm = { email: '', contactNote: '' }

const useNewsletterFormHook = () => {
    const [formRequest, setFormRequest] = useState({ ...initForm })
    const [isLoading, setIsLoading] = useState<boolean>(false)

    const _handleChange = (name: keyof typeof initForm, value: string) =>
        setFormRequest((prev) => ({ ...prev, [name]: value }))

    const _handleSubmit = (e: SyntheticEvent) => {
        e.preventDefault()
        if (isLoading) return

        setIsLoading(true)
        // longer than the server's own Mailchimp timeout (10s)
        post('/api/newsletter/subscribe', formRequest, { timeout: 15000 })
            .then((res) => {
                setFormRequest({ ...initForm })
                notify.success(
                    res.data?.needsConfirmation
                        ? 'Please check your inbox or spam folder to confirm your subscription.'
                        : 'You are subscribed to our newsletter.',
                    { title: 'Thank you!' },
                )
            })
            .catch((err: any) => {
                notify.error(
                    err?.response?.data?.message ||
                        'Something went wrong. Please try again later.',
                )
            })
            .finally(() => setIsLoading(false))
    }

    return { formRequest, isLoading, _handleChange, _handleSubmit }
}

export default useNewsletterFormHook
