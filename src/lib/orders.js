import { products } from '../data/mock'
import { deliveryEtaLine, getDelivery } from './checkout'
import { formatDate } from './format'

export const STATUS_FLOW = ['confirmed', 'packed', 'out', 'delivered']

export const STATUS_LABELS = {
  confirmed: 'Confirmed',
  packed: 'Packed',
  out: 'Out for delivery',
  delivered: 'Delivered',
}

export const STATUS_BADGES = {
  confirmed: 'bg-brand-100 text-brand-700',
  packed: 'bg-warning-bg text-warning',
  out: 'bg-brand-100 text-brand-700',
  delivered: 'bg-success-bg text-success',
}

const STEP_TIMES = ['10:12', '14:40', '09:05', '16:20']

export function statusIndex(status) {
  return STATUS_FLOW.indexOf(status)
}

export function isActiveOrder(order) {
  return order.status !== 'delivered'
}

export function nextStatus(status) {
  const index = statusIndex(status)
  if (index < 0 || index >= STATUS_FLOW.length - 1) return status
  return STATUS_FLOW[index + 1]
}

export function statusLabel(status) {
  return STATUS_LABELS[status] || status
}

export function orderThumbs(order, limit = 3) {
  return (order.items || [])
    .slice(0, limit)
    .map((item) => ({
      key: `${item.productId}-${item.size}`,
      src:
        item.image ||
        products.find((p) => p.id === item.productId)?.image ||
        '',
      name: item.name,
    }))
    .filter((thumb) => thumb.src)
}

export function orderDateLine(order) {
  if (order.status === 'delivered' && order.deliveredOn) {
    return `Delivered ${formatDate(order.deliveredOn, 'short')}`
  }
  if (order.placedOn) {
    return formatDate(order.placedOn, 'short')
  }
  return ''
}

export function orderEtaLine(order) {
  if (order.status === 'delivered') {
    return order.deliveredOn
      ? `Delivered ${formatDate(order.deliveredOn, 'short')}`
      : 'Delivered'
  }
  return deliveryEtaLine(order.deliveryId || 'standard')
}

export function timelineSteps(order) {
  const current = statusIndex(order.status)
  const deliveredDate =
    order.status === 'delivered' && order.deliveredOn
      ? formatDate(order.deliveredOn, 'short')
      : null

  return STATUS_FLOW.map((id, index) => ({
    label: STATUS_LABELS[id],
    meta:
      index === 3 && deliveredDate
        ? `${deliveredDate}, ${STEP_TIMES[3]}`
        : STEP_TIMES[index],
    state:
      index < current ? 'done' : index === current ? 'current' : 'future',
  }))
}

export function courierFor(order) {
  return {
    name: 'Ade Courier',
    phone: '+234 801 555 0199',
  }
}

export function deliveryLine(order) {
  const option = getDelivery(order.deliveryId || 'standard')
  return `${option.label}, ${option.eta}`
}

export function itemImage(item) {
  if (item.image) return item.image
  return products.find((p) => p.id === item.productId)?.image || ''
}

export const returnReasons = [
  'Wrong size',
  'Not as described',
  'Damaged',
  'Changed my mind',
]

export const refundMethods = [
  { id: 'original', label: 'Original payment' },
  { id: 'credit', label: 'Store credit' },
]
