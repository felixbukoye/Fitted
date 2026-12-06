import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Outlet, useLocation } from 'react-router-dom'
import { matchPath } from 'react-router-dom'
import { screens } from '../routes'
import BottomNav from './BottomNav'
import PageHeader from './PageHeader'

export default function AppShell() {
  const location = useLocation()
  const reduceMotion = useReducedMotion()

  const screen = screens.find((s) => matchPath({ path: s.path, end: true }, location.pathname))
  const chrome = screen?.chrome ?? 'header'

  return (
    <div className="phone-frame">
      <div className="flex h-full flex-col overflow-hidden">
        {chrome === 'header' && screen && <PageHeader title={screen.name} />}

        <main className="no-scrollbar relative min-h-0 flex-1 overflow-y-auto">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={location.pathname}
              className={chrome === 'none' ? 'h-full' : 'min-h-full'}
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
