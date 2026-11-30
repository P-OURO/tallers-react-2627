import { Link, useNavigate, useParams } from 'react-router'
import { useContext } from 'react'
import { TasquesContext } from '../context/TasquesContext.js'
import Targeta from '../components/Targeta.jsx'
import Boto from '../components/Boto.jsx'

function PaginaTasca() {
    const { id } = useParams()
    const navigate = useNavigate()
    const { tasques, toggleTasca, eliminaTasca } = useContext(TasquesContext)
    const tasca = tasques.find((candidata) => candidata.id === id)

    if (!tasca) {
        return (
            <div className='container'>
                <Targeta titol="Tasca no trobada">
                    <p>No existeix cap tasca amb aquest identificador.</p>
                    <Link to="/tasques" className="font-bold hover:text-[#d175ff]">Torna a les tasques</Link>
                </Targeta>
            </div>
        )
    }

    function elimina() {
        eliminaTasca(tasca.id)
        navigate('/tasques', { replace: true })
    }

    return (
        <div className='container'>
            <h2>{tasca.text}</h2>
            <p>Estat: {tasca.feta ? 'Feta' : 'Pendent'}</p>
            <Boto variant="secundari" onClick={() => toggleTasca(tasca.id)}>
                {tasca.feta ? 'Marca com a pendent' : 'Marca com a feta'}
            </Boto>

            <Boto variant="perill" onClick={elimina}>Elimina</Boto>
            <Link to="/tasques" className="font-bold hover:text-[#d175ff]">Torna a les tasques</Link>
        </div>
    )
} export default PaginaTasca