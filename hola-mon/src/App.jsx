import { Route, Routes } from 'react-router'
import Layout from './components/Layout.jsx'
import PaginaInici from './pages/PaginaInici.jsx'
import PaginaNoTrobada from './pages/PaginaNoTrobada.jsx'
import PaginaTasques from './pages/PaginaTasques.jsx'
import PaginaTasca from './pages/PaginaTasca.jsx'

//Export default -> sin {}
//Export sense default -> amb {}

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<PaginaInici />} />
        <Route path="tasques" element={<PaginaTasques />} />
        <Route path="tasques/:id" element={<PaginaTasca />} />
        <Route path="*" element={<PaginaNoTrobada />} />
      </Route>
    </Routes>
  )
}
export default App