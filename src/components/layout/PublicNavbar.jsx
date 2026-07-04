import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, CakeSlice } from 'lucide-react'
import { useAdminData } from '../../data/AdminDataContext'

const LINKS = [
  { to: '/', label: 'Inicio' },
  { to: '/pasteles', label: 'Pasteles' },
  { to: '/promociones', label: 'Promociones' },
  { to: '/clientes-satisfechos', label: 'Clientes Satisfechos' },
  { to: '/contacto', label: 'Contacto' }
]

// Barra de navegación siempre en formato móvil (menú hamburguesa): la app
// se ve como una app de celular sin importar el tamaño de la ventana
// desde donde se abra, así que no existe una versión "de escritorio" con
// los enlaces en fila.
export default function PublicNavbar() {
  const [open, setOpen] = useState(false)
  const { business } = useAdminData()

  return (
    <header className="sticky top-0 z-40 bg-header/90 backdrop-blur shadow-soft theme-transition">
      <nav className="flex items-center justify-between px-5 py-4">
        <Link to="/" className="flex items-center gap-2 font-display text-lg font-semibold text-primary truncate">
          {business.logoUrl ? (
            <img src={business.logoUrl} alt={`Logotipo de ${business.businessName}`} className="h-8 w-8 object-contain rounded-full shrink-0" />
          ) : (
            <CakeSlice size={24} strokeWidth={2} aria-hidden="true" className="shrink-0" />
          )}
          <span className="truncate">{business.businessName}</span>
        </Link>

        <button
          className="p-2 rounded-full hover:bg-surface transition-colors shrink-0"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <ul className="flex flex-col gap-1 px-5 pb-4 animate-fade-in-up">
          {LINKS.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                onClick={() => setOpen(false)}
                className="block py-2 font-medium text-text-main hover:text-primary"
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
