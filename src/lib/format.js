const shortDate = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' })
const longDate = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

function parseDate(value) {
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : value
  }
  if (typeof value === 'string') {
    const parts = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim())
    if (parts) {
      return new Date(Number(parts[1]), Number(parts[2]) - 1, Number(parts[3]))
    }
    const parsed = new Date(value)
    return Number.isNaN(parsed.getTime()) ? null : parsed
  }
  return null
}

/** Formats an amount as naira, for example 28500 becomes ₦28,500. */
export function formatMoney(amount) {
  const value = Number(amount)
  if (!Number.isFinite(value)) return '₦0'
  return '₦' + Math.round(value).toLocaleString('en-NG')
}

/** Formats a date. Use style "short" for 22 Nov, the default gives 22 Nov 2026. */
export function formatDate(value, style = 'long') {
  const date = parseDate(value)
  if (!date) return ''
  return (style === 'short' ? shortDate : longDate).format(date)
}
