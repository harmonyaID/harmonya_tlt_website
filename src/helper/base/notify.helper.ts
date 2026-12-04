import loadBootstrapHelper from '@/helper/base/loadBootstrap.helper'

export type NotifyType = 'success' | 'error' | 'warning' | 'info' | 'primary'

export type NotifyPosition =
    | 'top-start'
    | 'top-center'
    | 'top-end'
    | 'bottom-start'
    | 'bottom-center'
    | 'bottom-end'

export interface NotifyOptions {
    /** Variant; maps to a brand color (default: 'primary'). */
    type?: NotifyType
    /** Optional bold heading above the message. */
    title?: string
    /** Any CSS color (hex, rgb, var(--x)) to override the variant color. */
    color?: string
    /** Auto-hide delay in ms. Use 0 to keep it until dismissed. Default 4000. */
    duration?: number
    /** Default 'top-end'. */
    position?: NotifyPosition
    /** Show the close button. Default true. */
    closable?: boolean
}

const POSITION_CLASS: Record<NotifyPosition, string> = {
    'top-start': 'top-0 start-0',
    'top-center': 'top-0 start-50 translate-middle-x',
    'top-end': 'top-0 end-0',
    'bottom-start': 'bottom-0 start-0',
    'bottom-center': 'bottom-0 start-50 translate-middle-x',
    'bottom-end': 'bottom-0 end-0',
}

function getContainer(position: NotifyPosition): HTMLElement {
    const id = `notify-container-${position}`
    let container = document.getElementById(id)

    if (!container) {
        container = document.createElement('div')
        container.id = id
        container.className = `notify-container toast-container position-fixed p-3 ${POSITION_CLASS[position]}`
        document.body.appendChild(container)
    }

    return container
}

/**
 * Show a Bootstrap 5 toast. Safe to call from anywhere on the client
 * (components, event handlers, services). No provider required.
 */
export async function notify(
    message: string,
    options: NotifyOptions = {},
): Promise<void> {
    if (typeof window === 'undefined') return

    const {
        type = 'primary',
        title,
        color,
        duration = 5000,
        position = 'top-end',
        closable = true,
    } = options

    const { Toast } = await loadBootstrapHelper()

    const el = document.createElement('div')
    el.className = `toast notify-${type}`
    el.setAttribute('role', type === 'error' ? 'alert' : 'status')
    el.setAttribute('aria-live', type === 'error' ? 'assertive' : 'polite')
    el.setAttribute('aria-atomic', 'true')
    if (color) el.style.setProperty('--notify-color', color)

    const body = document.createElement('div')
    body.className = 'toast-body d-flex align-items-start gap-2'

    const content = document.createElement('div')
    content.className = 'flex-grow-1'

    // textContent (not innerHTML) so messages can never inject markup
    if (title) {
        const t = document.createElement('div')
        t.className = 'notify-title'
        t.textContent = title
        content.appendChild(t)
    }
    const m = document.createElement('div')
    m.textContent = message
    content.appendChild(m)
    body.appendChild(content)

    if (closable) {
        const close = document.createElement('button')
        close.type = 'button'
        close.className = 'btn-close'
        close.setAttribute('data-bs-dismiss', 'toast')
        close.setAttribute('aria-label', 'Close')
        body.appendChild(close)
    }

    el.appendChild(body)
    getContainer(position).appendChild(el)

    el.addEventListener('hidden.bs.toast', () => el.remove())

    new Toast(el, { autohide: duration > 0, delay: duration }).show()
}

// Shorthands: notify.success('Saved'), notify.error('Failed', { title: 'Oops' })
type Shorthand = (
    message: string,
    options?: Omit<NotifyOptions, 'type'>,
) => Promise<void>

const shorthand =
    (type: NotifyType): Shorthand =>
    (message, options) =>
        notify(message, { ...options, type })

notify.success = shorthand('success')
notify.error = shorthand('error')
notify.warning = shorthand('warning')
notify.info = shorthand('info')

export default notify
