'use client'
import { useEffect, useRef, useState } from 'react'
import useNestedFormHook from '@/hook/base/useNestedForm.hook'
import { createPropertyManagementForm } from '@/service/api/property.api'
import { isSuccess } from '@/helper/base/condition.helper'
import { useRouter } from 'next/navigation'
import { THANK_YOU_CONTACT } from '@/config/pagePath.config'
import { pushToDataLayer } from '@/helper/gtm.helper'
import {
    GTM_CONTACT_FORM_CONTACTED,
    GTM_PROPERTY_MANAGEMENT_BEGIN,
    GTM_PROPERTY_MANAGEMENT_SUBMIT,
    GTM_PROPERTY_MANAGEMENT_VIEW,
} from '@/config/gtm.config'

const initForm = {
    name: '',
    phoneNumber: '',
    email: '',
    propertyName: '',
    propertyType: '',
    propertyTypeId: '',
    numberOfRooms: '',
    propertyLocation: '',
    serviceOfInterest: '',
    description: '',
}

const usePropertyManagementFormHook = () => {
    const router = useRouter()

    const [formRequest, setFormRequest] = useState<any>({ ...initForm })
    const isFilling = useRef<boolean>(false)

    const [isLoading, setIsLoading] = useState<boolean>(false)

    const nestedForm = useNestedFormHook(formRequest, setFormRequest)

    const _handleChange = (name, value) => {
        if (!isFilling.current) {
            isFilling.current = true
            pushToDataLayer({
                event: GTM_PROPERTY_MANAGEMENT_BEGIN,
            })
        }

        nestedForm.__handleChange(name, value)
    }

    const _handleResForm = () => {
        setFormRequest({ ...initForm })
    }

    const _handleSubmit = () => {
        if (!isLoading) {
            setIsLoading(true)

            createPropertyManagementForm({
                ...formRequest,
                phoneNumber: formRequest.phoneNumber?.toString(),
            })
                .then((res) => {
                    if (isSuccess(res)) {
                        _handleResForm()

                        pushToDataLayer({
                            event: GTM_PROPERTY_MANAGEMENT_SUBMIT,
                            form: formRequest,
                        })

                        router.push(THANK_YOU_CONTACT)
                    }
                })
                .finally(() => setIsLoading(false))
        }
    }

    useEffect(() => {
        router.prefetch(THANK_YOU_CONTACT)

        pushToDataLayer({
            event: GTM_PROPERTY_MANAGEMENT_VIEW,
        })
    }, [])

    return {
        formRequest,
        isLoading,
        setFormRequest,
        _handleChange: _handleChange,

        _handleSubmit,
    }
}

export default usePropertyManagementFormHook
