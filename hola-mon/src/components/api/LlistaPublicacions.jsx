import { useState, useEffect } from 'react'
import { obtePublicacions } from '../../api/publicacions'
import Boto from '../Boto'
import Missatge from '../Missatge'

function LlistaPublicacions() {
  const [publicacions, setPublicacions] = useState([])
  const [carregant, setCarregant] = useState(true)
  const [error, setError] = useState('')
  const [recarregar, setRecarregar] = useState(0)

  useEffect(() => {
    async function carrega() {
      setCarregant(true)
      setError('')

      try {
        setPublicacions(await obtePublicacions());
      } catch (err) {
        setError(err.message);
      } finally {
        setCarregant(false);
      }
    }
    carrega();
  }, [recarregar])

  return (
    <div>
      {carregant && <Missatge text="Carregant publicacions" />}
      {!carregant && error && <Missatge text={error} tipus="error" />}

      {!carregant && !error && publicacions.length === 0 && (
        <Missatge text="No hi ha dades per mostrar." />
      )}

      {!carregant && !error && publicacions.length > 0 && (
        <ul className="grid gap-3 sm:grid-cols-2 mb-3">
          {publicacions.map((publicacio) => (
            <li key={publicacio.id} className='bg-amber-50 rounded p-2'>
              <h3 className="font-extrabold text-xl">{publicacio.titol}</h3>
              <p>{publicacio.cos}</p>
            </li>
          ))}
        </ul>
      )}
      <Boto disabled={carregant} onClick={() => setRecarregar((recarregar) => recarregar + 1)}>Tornar a carregar</Boto>
    </div>
  )
} export default LlistaPublicacions