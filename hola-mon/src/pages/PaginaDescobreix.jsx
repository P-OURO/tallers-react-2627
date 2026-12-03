import Targeta from '../components/Targeta.jsx'
import GosAleatori from '../components/api/GosAleatori.jsx'

function PaginaDescobreix() {

  return (
    <div className='container'>
      <Targeta titol="Gos Aleatori">
        <GosAleatori/>
      </Targeta>
    </div>
  )
} export default PaginaDescobreix