import Targeta from '../components/Targeta.jsx'
import GosAleatori from '../components/api/GosAleatori.jsx'
import LlistaPublicacions from '../components/api/LlistaPublicacions.jsx'
import LlistaPersonatges from '../components/api/LlistaPersonatges.jsx'

function PaginaDescobreix() {

  return (
    <div className='container mb-3'>
      <Targeta titol="Gos Aleatori">
        <GosAleatori />
      </Targeta>
      <Targeta titol="Publicacions Remotes">
        <LlistaPublicacions />
      </Targeta>
      <Targeta titol="Personatges de Rick and Morty">
        <LlistaPersonatges />
      </Targeta>
    </div>
  )
} export default PaginaDescobreix