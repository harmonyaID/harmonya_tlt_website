'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import useNestedFormHook from '@/hook/base/useNestedForm.hook'
import { createPropertyContactForm } from '@/service/api/property.api'
import { isSuccess } from '@/helper/base/condition.helper'
import { pushToDataLayer } from '@/helper/gtm.helper'
import {
    GTM_PROPERTY_INQUIRY_SENT,
    GTM_PROPERTY_VARIENAT_INQUIRY_SENT,
} from '@/config/gtm.config'
import { THANK_YOU_PROPERTY_INQUIRY } from '@/config/pagePath.config'

const DEFAULT_SOURCE_TYPE_ID = 1

const initForm = {
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
}

const usePropertyFormInquiryHook = (
    propertyId?: string | number | null,
    {
        property,
        isPropertyVariant = false,
    }: {
        // detail property / property variant, untuk event GTM
        property?: any
        isPropertyVariant?: boolean
    } = {},
) => {
    const router = useRouter()

    const [formRequest, setFormRequest] = useState<any>({ ...initForm })

    const [isLoading, setIsLoading] = useState<boolean>(false)

    const nestedForm = useNestedFormHook(formRequest, setFormRequest)

    const _handleResForm = () => {
        setFormRequest({ ...initForm })
    }

    const _handleSubmit = () => {
        if (isLoading) return

        setIsLoading(true)

        createPropertyContactForm({
            propertyId: Number(propertyId) || null, // nullable|integer
            sourceTypeId: DEFAULT_SOURCE_TYPE_ID, // nullable|integer
            name: formRequest.name, // required|string
            email: formRequest.email, // required|email
            subject: formRequest.subject, // required|string
            message: formRequest.message, // required|string
            phone: formRequest.phone || null, // nullable|string
        })
            .then((result) => {
                if (isSuccess(result)) {
                    // key event spesifik per property (slug); data diri
                    // pengirim tidak ikut dikirim ke dataLayer
                    const slug = property?.seo?.slug || ''
                    pushToDataLayer({
                        event:
                            (isPropertyVariant
                                ? GTM_PROPERTY_VARIENAT_INQUIRY_SENT
                                : GTM_PROPERTY_INQUIRY_SENT) + slug,
                        property: {
                            id: property?.id ?? propertyId ?? '',
                            slug,
                            name: property?.nickname || property?.name || '',
                        },
                        subject: formRequest.subject,
                    })

                    _handleResForm()

                    router.push(THANK_YOU_PROPERTY_INQUIRY)
                }
            })
            .catch(() => {})
            .finally(() => setIsLoading(false))
    }

    useEffect(() => {
        router.prefetch(THANK_YOU_PROPERTY_INQUIRY)
    }, [])

    return {
        formRequest,
        isLoading,
        setFormRequest,

        _handleChange: nestedForm.__handleChange,

        _handleSubmit,
    }
}

export default usePropertyFormInquiryHook
