import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Discover from './pages/Discover'
import SongDetails from './pages/SongDetails'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Discover />} />
        <Route path="/song/:id" element={<SongDetails />} />
      </Routes>
    </BrowserRouter>
  )
}
