import { Link } from 'react-router'
import Targeta from "../components/Targeta";

function PaginaNoTrobada() {
    return (
        <div className='container'>
            <Targeta titol="Pàgina no trobada! :(">
                <p className="font-bold">Error 404</p>
                <Link to="/" className="font-bold hover:text-[#d175ff]">Torna a la pàgina d'inici</Link>
            </Targeta>
        </div>
    )
} export default PaginaNoTrobada
