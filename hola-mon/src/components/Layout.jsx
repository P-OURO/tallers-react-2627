import { NavLink, Outlet } from 'react-router'

function classeEnllac({ isActive }) {
    return isActive ? 'text-2xl font-bold text-[#dfbcf0] underline' : 'text-2xl font-bold'
}

function Layout() {
    return (
        <div className='container'>
            <header>
                <h1 className='font-extrabold text-7xl'>Hola món!</h1>
                <nav aria-label="Navegació principal" className='container-buttons'>
                    <NavLink to="/" end className={classeEnllac}>Inici</NavLink>
                    <NavLink to="/tasques" className={classeEnllac}>Tasques</NavLink>
                    <NavLink to="/descobreix" className={classeEnllac}>Descobreix</NavLink>
                </nav>
            </header>

            <main>
                <Outlet />
            </main>

            <footer>Paula Ouro - React 19 · Vite 8 · Tailwind CSS 4</footer>
        </div>
    )
}

export default Layout