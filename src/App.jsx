import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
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

const realScreens = {
  S1: <SignIn />,
  S3: <Shop />,
  S4: <Search />,
  S5: <ProductListing />,
  S7: <ProductDetail />,
  S9: <Reviews />,
  S10: <SellerStore />,
  S11: <ZuriHome />,
  S12: <ZuriChat />,
}

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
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
      </BrowserRouter>
    </StoreProvider>
  )
}
