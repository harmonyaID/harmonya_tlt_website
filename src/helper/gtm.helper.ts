declare global {
    interface Window {
        dataLayer: Record<string, any>[]
    }
}

export const pushToDataLayer = (data: Record<string, any>) => {
    window.dataLayer = window.dataLayer || []
    window.dataLayer.push(data)
}
