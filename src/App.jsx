import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Guides from './pages/Guides'
import GuideProfile from './pages/GuideProfile'
import MyBookings from './pages/MyBookings'
import GuideDashboard from './pages/GuideDashboard'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/guides" element={<Guides />} />
      <Route path="/guides/:id" element={<GuideProfile />} />
      <Route path="/my-bookings" element={<MyBookings />} />
      <Route path="/guide-dashboard" element={<GuideDashboard />} />
    </Routes>
  )
}

export default App