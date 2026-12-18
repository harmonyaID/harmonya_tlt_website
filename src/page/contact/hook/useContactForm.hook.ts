'use client'
import { useEffect, useRef, useState } from 'react'
import useNestedFormHook from '@/hook/base/useNestedForm.hook'
import { addFormContact } from '@/service/api/contact.api'
import { isSuccess } from '@/helper/base/condition.helper'
import { pushToDataLayer } from '@/helper/gtm.helper'
import {
    GTM_CONTACT_FORM_BEGIN_CONTACT,
    GTM_CONTACT_FORM_CONTACTED,
} from '@/config/gtm.config'
import { THANK_YOU_BOAT, THANK_YOU_CONTACT } from '@/config/pagePath.config'
import { useRouter } from 'next/navigation'

const initForm = {
    name: '',
    phone: '',
    email: '',
    formTypeId: '1',
    subject: '',
    message: '',
}

const useContactFormHook = () => {
    const router = useRouter()

    const [formRequest, setFormRequest] = useState<any>({ ...initForm })

    const [isLoading, setIsLoading] = useState<boolean>(false)

    const isFillingForm = useRef<boolean>(false)

    const nestedForm = useNestedFormHook(formRequest, setFormRequest)

    const _handleResForm = () => {
        setFormRequest({ ...initForm })
    }

    const _handleChange = (name, value) => {
        if (!isFillingForm.current) {
            pushToDataLayer({
                event: GTM_CONTACT_FORM_BEGIN_CONTACT,
            })
            isFillingForm.current = true
        }

        nestedForm.__handleChange(name, value)
    }

    const _handleSubmit = () => {
        if (!isLoading) {
            setIsLoading(true)
            addFormContact(formRequest)
                .then((resData) => {
                    setIsLoading(false)

                    if (isSuccess(resData)) {
                        pushToDataLayer({
                            event: GTM_CONTACT_FORM_CONTACTED,
                            form: formRequest,
                        })

                        _handleResForm()

                        router.push(THANK_YOU_CONTACT)
                    }
                })
                .catch((err) => {
                    console.log('err: ', err)
                    setIsLoading(false)
                })
        }
    }

    useEffect(() => {
        router.prefetch(THANK_YOU_CONTACT)
    }, [])

    return {
        formRequest,
        isLoading,
        setFormRequest,

        _handleChange,

        _handleSubmit,
    }
}

export default useContactFormHook
