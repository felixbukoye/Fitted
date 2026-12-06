/** Flies a product thumbnail to the bag icon, if one is on screen. */
export function flyToCart(img: HTMLImageElement | null | undefined) {
  if (!img) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const target = document.querySelector<HTMLElement>('[data-cart-target]')
  if (!target) return

  const from = img.getBoundingClientRect()
  const to = target.getBoundingClientRect()
  if (from.width === 0 || to.width === 0) return

  const clone = document.createElement('img')
  clone.src = img.currentSrc || img.src
  clone.alt = ''
  clone.style.cssText = [
    `position:fixed`,
    `left:${from.left}px`,
    `top:${from.top}px`,
    `width:${from.width}px`,
    `height:${from.height}px`,
    `object-fit:cover`,
    `border-radius:16px`,
    `z-index:80`,
    `pointer-events:none`,
    `transition:transform 520ms cubic-bezier(0.2,0.8,0.2,1),opacity 520ms cubic-bezier(0.2,0.8,0.2,1)`,
  ].join(';')
  document.body.appendChild(clone)

  const dx = to.left + to.width / 2 - (from.left + from.width / 2)
  const dy = to.top + to.height / 2 - (from.top + from.height / 2)
  const scale = Math.max(0.08, 32 / from.width)

  requestAnimationFrame(() => {
    clone.style.transform = `translate(${dx}px, ${dy}px) scale(${scale})`
    clone.style.opacity = '0.4'
  })
  window.setTimeout(() => clone.remove(), 560)
}
