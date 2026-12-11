import { useState, useEffect } from 'react'
import { obteGosAleatori } from '../../api/gossos'
import Boto from '../Boto'
import Missatge from '../Missatge'

function GosAleatori() {
  const [gos, setGos] = useState('')
  const [carregant, setCarregant] = useState(true)
  const [error, setError] = useState('')
  const [recarregar, setRecarregar] = useState(0)

  useEffect(() => {
    const controlador = new AbortController()

    async function carrega() {
      setCarregant(true)
      setError('')

      try {
        setGos(await obteGosAleatori(controlador.signal));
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
      {carregant && <Missatge text="Carregant gos" />}
      {!carregant && error && <Missatge text={error} tipus="error" />}

      {!carregant && !error && gos.length === 0 && (
        <Missatge text="No hi ha dades per mostrar." />
      )}

      {!carregant && !error && gos.length > 0 && (
        <img className="mb-3" src={gos} alt="Imatge d'un gos"></img>
      )}

      <Boto disabled={carregant} onClick={() => setRecarregar((recarregar) => recarregar + 1)}>Un altre gos</Boto>
    </div>
  )
} export default GosAleatori