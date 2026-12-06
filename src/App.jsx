import { useEffect, useState } from 'react'
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import AppShell from './components/AppShell'
import Placeholder from './components/Placeholder'
import ResetButton from './components/ResetButton'
import { screens } from './routes'
import ProductDetail from './screens/ProductDetail'
import ProductListing from './screens/ProductListing'
import Reviews from './screens/Reviews'
import Search from './screens/Search'
import SellerStore from './screens/SellerStore'
import Shop from './screens/Shop'
import SignIn from './screens/SignIn'
import StoreProvider from './store/StoreContext'
import ZuriChat from './screens/ZuriChat'
import ZuriHome from './screens/ZuriHome'
import OutfitDetail from './screens/OutfitDetail'
import SavedLooks from './screens/SavedLooks'
import Cart from './screens/Cart'
import CheckoutDelivery from './screens/CheckoutDelivery'
import CheckoutPayment from './screens/CheckoutPayment'
import CheckoutReview from './screens/CheckoutReview'
import OrderConfirmed from './screens/OrderConfirmed'
import Orders from './screens/Orders'
import OrderTracking from './screens/OrderTracking'
import OrderReturn from './screens/OrderReturn'
import Wishlist from './screens/Wishlist'
import Profile from './screens/Profile'
import StyleProfile from './screens/StyleProfile'
import Home from './screens/Home'
import Categories from './screens/Categories'
import Splash from './screens/Splash'

const SPLASH_KEY = 'fitted-splash-seen'

const realScreens = {
  S1: <SignIn />,
  S2: <Home />,
  S3: <Shop />,
  S4: <Search />,
  S27: <Categories />,
  S5: <ProductListing />,
  S7: <ProductDetail />,
  S9: <Reviews />,
  S10: <SellerStore />,
  S11: <ZuriHome />,
  S12: <ZuriChat />,
  S13: <OutfitDetail />,
  S15: <SavedLooks />,
  S16: <Cart />,
  S17: <CheckoutDelivery />,
  S18: <CheckoutPayment />,
  S19: <CheckoutReview />,
  S20: <OrderConfirmed />,
  S21: <Orders />,
  S22: <OrderTracking />,
  S23: <OrderReturn />,
  S24: <Wishlist />,
  S25: <Profile />,
  S26: <StyleProfile />,
}

export default function App() {
  const [splashDone, setSplashDone] = useState(() => {
    try {
      return window.sessionStorage.getItem(SPLASH_KEY) === '1'
    } catch {
      return false
    }
  })

  function finishSplash() {
    try {
      window.sessionStorage.setItem(SPLASH_KEY, '1')
    } catch {
      // ignore storage errors
    }
    setSplashDone(true)
  }

  useEffect(() => {
    if (splashDone) return undefined
    const timer = window.setTimeout(finishSplash, 1600)
    return () => window.clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [splashDone])

  if (!splashDone) {
    return <Splash onContinue={finishSplash} />
  }

  return (
    <StoreProvider>
      <HashRouter>
        <Routes>
          <Route element={<AppShell />}>
            {screens.map((screen) => (
              <Route
                key={screen.id}
                path={screen.path}
                element={realScreens[screen.id] ?? <Placeholder screen={screen} />}
              />
            ))}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
        <ResetButton />
      </HashRouter>
    </StoreProvider>
  )
}
