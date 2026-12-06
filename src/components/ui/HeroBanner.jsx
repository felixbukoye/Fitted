import AsyncImage from './AsyncImage'
import Button from './Button'
import { cn } from '../../lib/cn'

export default function HeroBanner({
  tag,
  headline,
  image,
  ctaLabel,
  onCta,
  slideCount = 1,
  activeSlide = 0,
  onSlideChange,
  className,
}) {
  return (
    <section
      className={cn('relative h-44 shrink-0 overflow-hidden rounded-24', className)}
      style={{ background: 'linear-gradient(135deg, #FDE3D3 0%, #F8C9AE 100%)' }}
      aria-label={headline}
    >
      <span aria-hidden="true" className="absolute inset-y-0 right-0 w-[55%] overflow-hidden">
        <AsyncImage
          src={image}
          alt=""
          fill
          skeletonClassName="rounded-none"
          imgClassName="h-full w-full object-cover object-top"
        />
      </span>
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, #FDE3D3 0%, rgba(253, 227, 211, 0.92) 45%, rgba(253, 227, 211, 0) 75%)',
        }}
      />
      <div className="relative flex h-full flex-col justify-between p-5">
        <div className="max-w-[64%]">
          <p className="text-overline uppercase text-brand-700">{tag}</p>
          <h2 className="mt-1 truncate font-serif text-display text-ink-900">{headline}</h2>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="dark" size="md" onClick={onCta}>
            {ctaLabel}
          </Button>
          {slideCount > 1 && (
            <div className="flex items-center" role="tablist" aria-label="Banner slides">
              {Array.from({ length: slideCount }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-selected={i === activeSlide}
                  aria-label={`Slide ${i + 1}`}
                  onClick={() => onSlideChange?.(i)}
                  className="flex h-6 w-6 items-center justify-center"
                >
                  <span
                    className={cn(
                      'h-1.5 w-1.5 rounded-pill transition-colors duration-200 ease-smooth',
                      i === activeSlide ? 'bg-brand-600' : 'bg-ink-400',
                    )}
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
