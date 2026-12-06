import { cn } from '../../lib/cn'

export default function ProductSheet({ children, className }) {
  return (
    <div className={cn('relative z-10 -mt-7 rounded-t-28 bg-white px-5 pb-8 pt-4', className)}>
      {children}
    </div>
  )
}
