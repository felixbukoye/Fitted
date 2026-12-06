import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import AppShell from './components/AppShell'
import Placeholder from './components/Placeholder'
import ResetButton from './components/ResetButton'
import { screens } from './routes'
import SignIn from './screens/SignIn'
import StoreProvider from './store/StoreContext'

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
                element={
                  screen.id === 'S1' ? <SignIn /> : <Placeholder screen={screen} />
                }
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
