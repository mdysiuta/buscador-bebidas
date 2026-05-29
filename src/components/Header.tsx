import { useMemo } from "react";
import { NavLink, useLocation } from "react-router-dom";

export default function Header() {
    const {pathname} = useLocation()

    const isHome = useMemo(() => pathname === '/', [pathname])
    
    return (
        <header>
            <h1 className="text-4xl font-bold">Buscador de bedidas</h1>
            <nav>
                <NavLink
                    to="/"
                    className={({isActive}) => isActive ? 'font-bold' : ''}>
                        Inicio
                </NavLink>
                <NavLink
                    to="/favoritos"
                    className={({isActive}) => isActive ? 'font-bold' : ''}>
                        Favoritos
                </NavLink>
            </nav>
            {isHome && (
                <form>
                    <div>
                        <label htmlFor="ingredient">Nombre o ingrediente</label>
                        <input
                            type="text"
                            name="ingredient"
                            id="ingredient"
                            placeholder="Nombre o ingrediente (vodka, tequila, coffee)"/>
                    </div>
                    <div>
                        <label htmlFor="category">Categoría</label>
                        <select
                            name="category"
                            id="category">
                                <option value="">-- Seleccione --</option>
                        </select>
                    </div>
                    <div>
                        <input
                            type="submit"
                            value="Buscar recetas"
                        />
                    </div>
                </form>
            )}
        </header>
    )
}