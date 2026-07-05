import { useMemo, useState } from 'react'
import { Flame, Maximize2, CakeSlice } from 'lucide-react'
import Button from '../ui/Button'
import CakeVisual from './CakeVisual'
import CakeLightbox from './CakeLightbox'
import { useAdminData } from '../../data/AdminDataContext'
import { useCakeStats } from '../../data/counters'

// Ranking = impulso inicial que configura el admin (design.manualBoost,
// editable en Pasteles → Categorías) + conteo real de pedidos en vivo.
// Al principio, cuando no hay pedidos reales todavía, manda el impulso
// que eligió el admin; con el tiempo, los pedidos reales van pesando más
// y el ranking se actualiza solo, sin que nadie tenga que tocar nada.
export default function BestSellersSection({ onChoose }) {
  const { getActiveDesigns } = useAdminData()
  const active = getActiveDesigns()
  const liveCounts = useCakeStats()

  const topCakes = useMemo(() => {
    return [...active]
      .sort((a, b) => {
        const scoreA = (a.manualBoost || 0) + (liveCounts[a.id] || 0)
        const scoreB = (b.manualBoost || 0) + (liveCounts[b.id] || 0)
        return scoreB - scoreA
      })
      .slice(0, 3)
  }, [active, liveCounts])

  const [expanded, setExpanded] = useState(null)

  if (topCakes.length === 0) return null

  return (
    <section className="py-4">
      <h2 className="text-lg font-semibold mb-3 flex items-center gap-2 px-1">
        <Flame className="text-primary" /> Los más pedidos
      </h2>
      <div className="flex gap-3 overflow-x-auto pb-1 -mx-1 px-1 snap-x snap-mandatory">
        {topCakes.map((cake) => (
          <div key={cake.id} className="shrink-0 w-40 snap-center bg-card rounded-card shadow-soft p-2">
            <CakeVisual cake={cake} aspect="aspect-square" />
            <div className="flex gap-1.5 mt-2">
              <Button size="sm" variant="secondary" icon={Maximize2} onClick={() => setExpanded(cake)} className="flex-1 !px-2">
                Ver
              </Button>
              <Button size="sm" icon={CakeSlice} onClick={() => onChoose(cake)} className="flex-1 !px-2">
                Elegir
              </Button>
            </div>
          </div>
        ))}
      </div>

      <CakeLightbox cake={expanded} onClose={() => setExpanded(null)} onChoose={onChoose} />
    </section>
  )
}
