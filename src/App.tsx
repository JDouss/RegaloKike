import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { CardPrintPage } from './pages/CardPrintPage'
import { HomePage } from './pages/HomePage'

export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/tarjeta" element={<CardPrintPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
