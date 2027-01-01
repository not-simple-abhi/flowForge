import { Route, Routes } from 'react-router'
import LandingPage from '@/pages/LandingPage'
import AuthPage from '@/pages/AuthPage'
import './landing.css'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<AuthPage key="login" mode="login" />} />
      <Route path="/register" element={<AuthPage key="register" mode="register" />} />
    </Routes>
  )
}
