import { Link } from 'react-router-dom'
import { CakeSlice, Percent, Heart, MessageCircle, Lock } from 'lucide-react'
import WelcomeTutorial from '../../components/order/WelcomeTutorial'
import { useAdminData } from '../../data/AdminDataContext'
import { getContactWhatsAppLink } from '../../utils/whatsapp'

// Los menús de Promociones, Clientes Satisfechos y Productos Adicionales
// viven ÚNICAMENTE dentro de sus propios botones. La página de inicio
// solo muestra el menú principal: nada de contenido suelto antes de que
// el cliente elija qué quiere ver.
const MENU_ITEMS = (modules) => [
  { to: '/crea-tu-pastel', icon: CakeSlice, label: 'Haga su pedido', emoji: '🍰', show: true },
  { to: '/promociones', icon: Percent, label: 'Promociones', emoji: '🎉', show: modules.promotions },
  { to: '/clientes-satisfechos', icon: Heart, label: 'Clientes satisfechos', emoji: '❤️', show: modules.satisfiedCustomers },
  { to: 'whatsapp', icon: MessageCircle, label: 'Comunícate con nosotros', emoji: '💬', show: true }
]

export default function Home() {
  const { business } = useAdminData()
  const modules = business.modules
  const items = MENU_ITEMS(modules).filter((i) => i.show)

  return (
    <div className="theme-transition relative">
      <WelcomeTutorial />

      {/* Banner principal */}
      <img
        src="/images/banner-principal.webp"
        alt={business.businessName}
        className="w-full aspect-[4/3] object-cover"
      />

      {/* Menú principal */}
      <section className="px-5 py-6">
        <div className="grid grid-cols-2 gap-4">
          {items.map((item) =>
            item.to === 'whatsapp' ? (
              <a
                key={item.label}
                href={getContactWhatsAppLink(business.whatsappNumber)}
                target="_blank"
                rel="noreferrer"
                className="flex flex-col items-center justify-center gap-2 bg-card rounded-card shadow-soft
                           hover:shadow-lift active:scale-95 transition-all duration-200
                           aspect-square p-4 text-center"
              >
                <span className="text-3xl">{item.emoji}</span>
                <span className="font-semibold text-sm">{item.label}</span>
              </a>
            ) : (
              <Link
                key={item.label}
                to={item.to}
                className="flex flex-col items-center justify-center gap-2 bg-card rounded-card shadow-soft
                           hover:shadow-lift active:scale-95 transition-all duration-200
                           aspect-square p-4 text-center"
              >
                <span className="text-3xl">{item.emoji}</span>
                <span className="font-semibold text-sm">{item.label}</span>
              </Link>
            )
          )}
        </div>
      </section>

      {/* Acceso casi invisible al panel administrador */}
      <Link
        to="/admin/acceso"
        aria-label="Acceso administrador"
        className="fixed bottom-3 left-3 z-20 p-2 text-text-muted/30 hover:text-text-muted/70 transition-colors"
      >
        <Lock size={14} />
      </Link>
    </div>
  )
}
