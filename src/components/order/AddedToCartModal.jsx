import { ShoppingCart } from 'lucide-react'
import Modal from '../common/Modal'
import Button from '../ui/Button'

export default function AddedToCartModal({ open, onContinue }) {
  return (
    <Modal open={open} onClose={onContinue} size="sm" showClose={false}>
      <div className="text-center">
        <div className="flex justify-center mb-4 text-primary">
          <ShoppingCart size={44} strokeWidth={1.5} />
        </div>
        <h3 className="text-xl font-semibold mb-2">¡Listo!</h3>
        <p className="text-text-muted mb-6">
          Tu pedido ya está registrado en nuestro carrito de compras. Ahora vuelve a crear tu nuevo pastel.
        </p>
        <Button fullWidth onClick={onContinue}>
          Continuar
        </Button>
      </div>
    </Modal>
  )
}
