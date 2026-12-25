type Currency = 'AUD' | 'IDR'

interface FormatCurrencyOptions {
    currency?: Currency
    locale?: string
    maximumFractionDigits?: number
}

export const currencyHelper = (
    value: number | string | null | undefined,
    {
        currency = 'IDR',
        locale,
        maximumFractionDigits,
    }: FormatCurrencyOptions = {},
): string => {
    const amount = Number(value)

    if (!Number.isFinite(amount)) return '-'

    if (currency === 'IDR') {
        const formatted = new Intl.NumberFormat('en-US', {
            maximumFractionDigits: 0,
        }).format(amount / 1000)

        return `IDR ${formatted} K`
    }

    const formatted = new Intl.NumberFormat(locale ?? 'en-AU', {
        style: 'currency',
        currency: 'AUD',
        maximumFractionDigits: maximumFractionDigits ?? 2,
    }).format(amount)

    return formatted.replace(/\$/g, 'A$')
}
