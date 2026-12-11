import { useState, useEffect } from 'react'
import { obtePersonatges } from '../../api/personatges'
import Boto from '../Boto'
import Missatge from '../Missatge'

function LlistaPersonatges() {
  const [personatges, setPersonatges] = useState([])
  const [carregant, setCarregant] = useState(true)
  const [error, setError] = useState('')
  const [recarregar, setRecarregar] = useState(0)

  useEffect(() => {
    const controlador = new AbortController()

    async function carrega() {
      setCarregant(true)
      setError('')

      try {
        setPersonatges(await obtePersonatges(controlador.signal));
      } catch (err) {
        if (err.name === 'AbortError') return
        setError(err.message);
      } finally {
        if (!controlador.signal.aborted) {
          setCarregant(false);
        }
      }
    }
    carrega();

    return () => controlador.abort()
  }, [recarregar])

  return (
    <div>
      {carregant && <Missatge text="Carregant personatges" />}
      {!carregant && error && <Missatge text={error} tipus="error" />}

      {!carregant && !error && personatges.length === 0 && (
        <Missatge text="No hi ha dades per mostrar." />
      )}

      {!carregant && !error && personatges.length > 0 && (
        <ul className="grid gap-3 sm:grid-cols-2 mb-3">
          {personatges.map((personatge) => (
            <li key={personatge.id} className='bg-amber-50 rounded p-2'>
              <img className="mb-3" src={personatge.imatge} alt="Imatge del personatge"></img>
              <h3 className="font-extrabold text-xl">{personatge.nom}</h3>
              <p>{personatge.estat}</p>
              <p>{personatge.especie}</p>
              <p>{personatge.origen}</p>
            </li>
          ))}
        </ul>
      )}

      <Boto onClick={() => setRecarregar((recarregar) => recarregar + 1)}>Tornar a carregar</Boto>
    </div>
  )
} export default LlistaPersonatges