import { Percent, CalendarRange, Plus } from 'lucide-react'
import Card from '../ui/Card'
import Button from '../ui/Button'
import PlaceholderMedia from '../ui/PlaceholderMedia'
import { formatCurrency } from '../../utils/pricing'
import { useAdminData } from '../../data/AdminDataContext'
import { useOrder } from '../../context/OrderContext'

export default function PromotionsSection() {
  const { business, getActivePromotions } = useAdminData()
  const { addPromotion } = useOrder()
  if (!business.modules.promotions) return null

  const promotions = getActivePromotions()
  if (promotions.length === 0) return null

  return (
    <section className="px-5 py-6">
      <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
        <Percent className="text-primary" /> Promociones
      </h2>
      {/* 2 tarjetas por fila: imagen arriba, detalles abajo */}
      <div className="grid grid-cols-2 gap-3">
        {promotions.map((promo) => (
          <Card key={promo.id} className="p-3 flex flex-col">
            <PlaceholderMedia label={promo.title} imageUrl={promo.imageUrl} aspect="aspect-square" className="mb-2" />
            <h3 className="font-semibold text-sm leading-tight">{promo.title}</h3>
            <p className="text-xs text-text-muted mt-1 line-clamp-2">{promo.description}</p>
            <p className="flex items-center gap-1 text-[11px] text-text-muted mt-1">
              <CalendarRange size={11} />
              Hasta {new Date(`${promo.endDate}T00:00:00`).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })}
            </p>
            <div className="flex items-center justify-between mt-2">
              <span className="font-display font-semibold text-primary text-sm">{formatCurrency(promo.price)}</span>
              <button
                onClick={() => addPromotion(promo)}
                aria-label={`Agregar ${promo.title} al pedido`}
                className="bg-primary text-button-text rounded-full p-1.5 hover:opacity-90 active:scale-95 transition-all"
              >
                <Plus size={14} />
              </button>
            </div>
          </Card>
        ))}
      </div>
    </section>
  )
}
