export const stripHtml = (html?: string): string => {
    if (!html) {
        return null
    }

    return html
        .replace(/<(h[1-6])\b[^>]*>[\s\S]*?<\/\1\s*>/gi, '') // headings + their text
        .replace(/<[^>]*>/g, '')
        .replace(/&([a-z])(?:acute|grave|circ|uml|tilde|cedil|ring|caron|slash);/gi, '$1') // &eacute; -> e
        .replace(/&(?:[lr][sd]quo|[sb]dquo|sbquo|quot|apos|#0*39|#x0*27|#821[6-9]|#822[0-2]|#x201[89a-e]);/gi, '') // quotes: no gap left in the word
        .replace(/&(?:#\d+|#x[\da-f]+|[a-z][a-z\d]*);/gi, ' ') // any other entity (&nbsp;, &mdash;, ...)
        .replace(/ {2,}/g, ' ')
        .trim()
}
