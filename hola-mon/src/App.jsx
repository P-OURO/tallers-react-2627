import { Link, Route, Routes } from 'react-router'
import PaginaInici from './pages/PaginaInici.jsx'
import PaginaTasques from './pages/PaginaTasques.jsx'

//Export default -> sin {}
//Export sense default -> amb {}

function App() {
  return (
    <div className='container'>
      <header>
        <h1 className='font-extrabold text-7xl'>Hola món!</h1>
        <nav aria-label="Navegació principal" className='container-buttons'>
          <Link to="/">Inici</Link>
          <Link to="/tasques">Tasques</Link>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<PaginaInici />} />
          <Route path="/tasques" element={<PaginaTasques />} />
        </Routes>
      </main>
    </div>
  )
}

export default App