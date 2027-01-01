import { Route, Routes } from 'react-router'
import LandingPage from '@/pages/LandingPage'
import './landing.css'

function Placeholder({ title }: { title: string }) {
  return (
    <main className="grid min-h-dvh place-content-center gap-6 text-center">
      <h1 className="text-4xl">{title}</h1>
      <p>Accounts are coming soon. Try the demo without signing in.</p>
      <a href="/#demo" className="btn primary">
        Back to demo
      </a>
    </main>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Placeholder title="Sign in" />} />
      <Route path="/register" element={<Placeholder title="Start building" />} />
    </Routes>
  )
}
