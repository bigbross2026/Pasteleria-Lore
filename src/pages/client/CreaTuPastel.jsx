import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CakeSlice, ArrowLeft } from 'lucide-react'
import CakeCarousel from '../../components/order/CakeCarousel'
import CakeLightbox from '../../components/order/CakeLightbox'
import CakeCustomizer from '../../components/order/CakeCustomizer'
import AddAnotherCakePrompt from '../../components/order/AddAnotherCakePrompt'
import AddedToCartModal from '../../components/order/AddedToCartModal'
import BestSellersSection from '../../components/order/BestSellersSection'
import { useAdminData } from '../../data/AdminDataContext'
import { useOrder } from '../../context/OrderContext'

// Máquina de estados simple del flujo de creación de pasteles:
// 'carousel' -> elegir diseño
// 'customize' -> personalizar sabor/relleno/tamaño/fecha
// 'addAnother' -> preguntar si desea agregar otro pastel
export default function CreaTuPastel() {
  const { addCake, openSummary } = useOrder()
  const { getActiveDesigns } = useAdminData()
  const cakes = getActiveDesigns()

  const [step, setStep] = useState('carousel')
  const [selectedCake, setSelectedCake] = useState(null)
  const [expandedCake, setExpandedCake] = useState(null)
  const [showAddedToCart, setShowAddedToCart] = useState(false)

  function chooseCake(cake) {
    setSelectedCake(cake)
    setExpandedCake(null)
    setStep('customize')
  }

  function handleConfirmCake(cakeOrderItem) {
    addCake(cakeOrderItem)
    setStep('addAnother')
  }

  function handleAddAnother() {
    setShowAddedToCart(true)
  }

  function handleContinueAfterAdded() {
    setShowAddedToCart(false)
    setSelectedCake(null)
    setStep('carousel')
  }

  function handleFinishCakes() {
    // Abre el resumen del carrito, que explica que la compra se completa
    // por WhatsApp, y desde ahí el cliente confirma el envío.
    openSummary()
  }

  return (
    <div className="px-5 py-6">
      <Link to="/" className="inline-flex items-center gap-1 text-sm text-text-muted hover:text-primary mb-4">
        <ArrowLeft size={16} /> Volver al inicio
      </Link>

      <h1 className="text-2xl font-semibold mb-1 flex items-center gap-2">
        <CakeSlice className="text-primary" /> Escoge tu diseño de pastel
      </h1>
      <p className="text-text-muted mb-6">Elige un diseño y personalízalo a tu gusto.</p>

      {cakes.length === 0 && (
        <p className="text-text-muted">Por ahora no hay diseños disponibles. Vuelve pronto.</p>
      )}

      {step === 'carousel' && cakes.length > 0 && (
        <>
          <CakeCarousel cakes={cakes} onExpand={setExpandedCake} onChoose={chooseCake} />
          <CakeLightbox cake={expandedCake} onClose={() => setExpandedCake(null)} onChoose={chooseCake} />
          <div className="mt-4">
            <BestSellersSection onChoose={chooseCake} />
          </div>
        </>
      )}

      {step === 'customize' && selectedCake && (
        <CakeCustomizer
          cake={selectedCake}
          onChangeDesign={() => setStep('carousel')}
          onConfirm={handleConfirmCake}
        />
      )}

      {step === 'addAnother' && (
        <AddAnotherCakePrompt onYes={handleAddAnother} onNo={handleFinishCakes} />
      )}

      <AddedToCartModal open={showAddedToCart} onContinue={handleContinueAfterAdded} />
    </div>
  )
}
