'use client'

import { SyntheticEvent, useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { post } from '@/service/api/@config/configAxios'
import notify from '@/helper/base/notify.helper'
import { pushToDataLayer } from '@/helper/gtm.helper'
import {
    GTM_NEWSLETTER_FORM_BEGIN_SUBSCRIBE,
    GTM_NEWSLETTER_FORM_SUBSCRIBED,
} from '@/config/gtm.config'
import { THANK_YOU_SUBSCRIBE } from '@/config/pagePath.config'

const initForm = { email: '', contactNote: '' }

const useNewsletterFormHook = () => {
    const router = useRouter()

    const [formRequest, setFormRequest] = useState({ ...initForm })
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const isFillingForm = useRef<boolean>(false)

    // The email itself is never pushed to the data layer (personal data)
    const _handleChange = (name: keyof typeof initForm, value: string) => {
        if (name === 'email' && !isFillingForm.current) {
            pushToDataLayer({ event: GTM_NEWSLETTER_FORM_BEGIN_SUBSCRIBE })
            isFillingForm.current = true
        }

        setFormRequest((prev) => ({ ...prev, [name]: value }))
    }

    const _handleSubmit = (e: SyntheticEvent) => {
        e.preventDefault()
        if (isLoading) return

        setIsLoading(true)
        // longer than the server's own Mailchimp timeout (10s)
        post('/api/newsletter/subscribe', formRequest, { timeout: 15000 })
            .then(() => {
                pushToDataLayer({ event: GTM_NEWSLETTER_FORM_SUBSCRIBED })
                setFormRequest({ ...initForm })
                router.push(THANK_YOU_SUBSCRIBE)
            })
            .catch((err: any) => {
                notify.error(
                    err?.response?.data?.message ||
                        'Something went wrong. Please try again later.',
                )
            })
            .finally(() => setIsLoading(false))
    }

    useEffect(() => {
        router.prefetch(THANK_YOU_SUBSCRIBE)
    }, [router])

    return { formRequest, isLoading, _handleChange, _handleSubmit }
}

export default useNewsletterFormHook
