import { HashRouter, Navigate, Route, Routes } from 'react-router'
import { DemoStage } from './app/DemoStage'
import { FoundationScreen } from './app/FoundationScreen'

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<DemoStage />}>
          <Route index element={<FoundationScreen screen="Home" />} />
          <Route path="inventory" element={<FoundationScreen screen="Inventory" />} />
          <Route path="activity" element={<FoundationScreen screen="Activity" />} />
          <Route path="household" element={<FoundationScreen screen="Household" />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
