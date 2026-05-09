import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Presentacion from './pages/Presentacion'
import Materias from './pages/Materias'
import Favoritos from './pages/Favoritos'
import './App.css'

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Presentacion />} />
        <Route path="/materias" element={<Materias />} />
        <Route path="/favoritos" element={<Favoritos />} />
      </Routes>
    </Router>
  )
}

export default App
