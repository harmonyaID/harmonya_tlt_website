export const stripHtml = (html?: string): string => {
    if (!html) {
        return null
    }

    return html
        .replace(/<(h[1-6])\b[^>]*>[\s\S]*?<\/\1\s*>/gi, '') // headings + their text
        .replace(/<[^>]*>/g, '')
        .trim()
}
