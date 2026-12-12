export const stripHtml = (html?: string): string => {
    if (!html) {
        return null
    }

    return html.replace(/<[^>]*>/g, '').trim()
}
