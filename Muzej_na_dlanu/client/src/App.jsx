import { Routes, Route, Navigate } from 'react-router-dom'
import { ModeProvider } from './context/ModeContext'
import Home from './pages/Home'
import Exhibits from './pages/Exhibits'
import MapPage from './pages/Map'
import Audio from './pages/Audio'
import AR from './pages/AR'
import BottomNav from './components/BottomNav'

function App() {
  return (
    <ModeProvider>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/exhibits" element={<Exhibits />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="/audio" element={<Audio />} />
          <Route path="/ar" element={<AR />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
        <BottomNav />
      </div>
    </ModeProvider>
  )
}

export default App