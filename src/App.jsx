import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import { Layout } from './components/Layout.jsx'
import { AdminDashboardPage } from './pages/AdminDashboardPage.jsx'
import { AdminLoginPage } from './pages/AdminLoginPage.jsx'
import { HallPage } from './pages/HallPage.jsx'
import { HomePage } from './pages/HomePage.jsx'
import { MyBookingsPage } from './pages/MyBookingsPage.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/hall/:hallId" element={<HallPage />} />
        <Route path="/my-bookings" element={<MyBookingsPage />} />
        <Route path="/admin" element={<Navigate to="/admin/login" replace />} />
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
