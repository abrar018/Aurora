import { HashRouter, Navigate, Outlet, Route, Routes } from 'react-router'
import { DemoStage } from './app/DemoStage'
import { usePreferences } from './store/preferences'
import { Onboarding } from './features/onboarding/Onboarding'
import { Home } from './features/home/Home'
import { Inventory } from './features/inventory/Inventory'
import { Activity } from './features/activity/Activity'
import { Review } from './features/review/Review'
import { Shopping } from './features/shopping/Shopping'
import { Household } from './features/household/Household'
import { Premium } from './features/premium/Premium'
import { PremiumGate } from './features/premium/PremiumGate'
import { Upgrade } from './features/premium/Upgrade'
import { Expiry } from './features/premium/Expiry'
import { Meals } from './features/premium/Meals'
import { History } from './features/premium/History'

function RequireSetup() {
  const complete = usePreferences((state) => state.setup.complete)
  return complete ? <Outlet /> : <Navigate to="/setup" replace />
}

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<DemoStage />}>
          <Route path="setup" element={<Onboarding />} />
          <Route element={<RequireSetup />}>
            <Route index element={<Home />} />
            <Route path="inventory" element={<Inventory />} />
            <Route path="activity" element={<Activity />} />
            <Route path="review" element={<Review />} />
            <Route path="shopping" element={<Shopping />} />
            <Route path="household" element={<Household />} />
            <Route path="premium" element={<Premium />} />
            <Route path="premium/upgrade" element={<Upgrade />} />
            <Route element={<PremiumGate />}>
              <Route path="premium/expiry" element={<Expiry />} />
              <Route path="premium/meals" element={<Meals />} />
              <Route path="premium/history" element={<History />} />
            </Route>
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
