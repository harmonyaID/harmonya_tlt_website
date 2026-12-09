'use client'
import { ReactNode, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

const CreatePortalLayout = ({
    children,
    isUseBody = true,
}: {
    children?: ReactNode
    isUseBody?: boolean
}) => {
    // Render the portal only after mount so the first client render matches
    // the server output (null) and avoids hydration mismatches.
    const [rootElement, setRootElement] = useState<HTMLElement | null>(null)

    useEffect(() => {
        setRootElement(
            isUseBody
                ? window.document.body
                : window.document.getElementById('root'),
        )
    }, [isUseBody])

    if (!rootElement) {
        return null
    }

    return createPortal(children, rootElement)
}

export default CreatePortalLayout
