import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Outlet, useLocation } from 'react-router-dom'
import { matchPath } from 'react-router-dom'
import { screens } from '../routes'
import { sellers } from '../data/mock'
import BottomNav from './BottomNav'
import CartButton from './CartButton'
import PageHeader from './PageHeader'

export default function AppShell() {
  const location = useLocation()
  const reduceMotion = useReducedMotion()

  const screen = screens.find((s) => matchPath({ path: s.path, end: true }, location.pathname))
  const chrome = screen?.chrome ?? 'header'

  let title = screen?.name
  let headerRight
  if (screen?.id === 'S5') {
    const params = new URLSearchParams(location.search)
    title = params.get('category') || params.get('q') || 'Products'
    headerRight = <CartButton />
  } else if (screen?.id === 'S10') {
    const sellerId = location.pathname.split('/').pop()
    title = sellers.find((s) => s.id === sellerId)?.name || 'Seller'
  }

  const fill = chrome === 'frame'

  return (
    <div className="phone-frame" id="phone-frame">
      <div className="flex h-full flex-col overflow-hidden">
        {chrome === 'header' && screen && <PageHeader title={title} right={headerRight} />}

        <main className="no-scrollbar relative min-h-0 flex-1 overflow-y-auto">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={location.pathname}
              className={fill ? 'h-full' : 'min-h-full'}
              initial={{ opacity: 0, x: reduceMotion ? 0 : 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: reduceMotion ? 0 : -16 }}
              transition={{ duration: reduceMotion ? 0.15 : 0.2, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>

        {chrome === 'nav' && <BottomNav />}
      </div>
    </div>
  )
}
