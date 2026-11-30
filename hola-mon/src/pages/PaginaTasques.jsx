import { useContext, useEffect, useState } from "react";
import Targeta from "../components/Targeta";
import FiltreTasques from "../components/FiltreTasques"
import FormulariTasca from "../components/FormulariTasca"
import LlistaTasques from "../components/LlistaTasques"
import { TasquesContext } from "../context/TasquesContext";

function PaginaTasques() {
    const CLAU_FILTRE = 'hola-mon.filtre'
    const FILTRES_VALIDS = ['totes', 'pendents', 'fetes']
    const [filtre, setFiltre] = useState(llegeixFiltre)
    const { tasques } = useContext(TasquesContext)

    function llegeixFiltre() {
        try {
            const guardat = localStorage.getItem(CLAU_FILTRE)
            if (!guardat) return 'totes'

            const valor = JSON.parse(guardat)
            return FILTRES_VALIDS.includes(valor) ? valor : 'totes'
        } catch {
            return 'totes';
        }
    }

    useEffect(() => {
        try {
            localStorage.setItem(CLAU_FILTRE, JSON.stringify(filtre))
        } catch {
            // L’aplicació continua funcionant en memòria.
        }
    }, [filtre])

    return (
        <div className='container'>
            <Targeta titol="Tasques">
                <FormulariTasca/>
                <FiltreTasques filtre={filtre} onCanviaFiltre={setFiltre} />
                <LlistaTasques filtre={filtre} />
            </Targeta>
        </div>
    )
} export default PaginaTasques