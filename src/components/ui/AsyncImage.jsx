import { useEffect, useState } from 'react'
import Skeleton from './Skeleton'
import { cn } from '../../lib/cn'

const SKELETON_MS = 600

/**
 * Shows a skeleton for 600 ms, then the image.
 * Pass `fill` to cover the parent box instead of a fixed skeleton size.
 */
export default function AsyncImage({
  src,
  alt = '',
  className,
  skeletonClassName,
  imgClassName,
  fill = false,
  ...rest
}) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setReady(false)
    const timer = window.setTimeout(() => setReady(true), SKELETON_MS)
    return () => window.clearTimeout(timer)
  }, [src])

  if (!ready) {
    if (fill) {
      return (
        <Skeleton
          className={cn('absolute inset-0 h-full w-full rounded-none', skeletonClassName)}
          aria-hidden="true"
        />
      )
    }
    return <Skeleton className={cn('h-full w-full', skeletonClassName)} aria-hidden="true" />
  }

  return (
    <img
      src={src}
      alt={alt}
      className={cn(className, imgClassName)}
      loading="lazy"
      {...rest}
    />
  )
}
