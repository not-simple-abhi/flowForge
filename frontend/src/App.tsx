import { Route, Routes } from 'react-router'
import InitializationPage from '@/pages/InitializationPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<InitializationPage />} />
    </Routes>
  )
}
