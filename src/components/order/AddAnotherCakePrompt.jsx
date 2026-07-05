import { CakeSlice, MessageCircle } from 'lucide-react'
import Button from '../ui/Button'
import Card from '../ui/Card'

export default function AddAnotherCakePrompt({ onYes, onNo }) {
  return (
    <Card className="mx-auto text-center animate-fade-in-up">
      <CakeSlice size={36} className="mx-auto mb-3 text-primary" strokeWidth={1.5} />
      <h3 className="text-xl font-semibold mb-2">¿Le gustaría agregar otro pastel?</h3>
      <p className="text-sm text-text-muted mb-5">
        Si finalizas, tu compra se completará directamente con Pastelería Lorenita por WhatsApp.
      </p>
      <div className="flex flex-col gap-3">
        <Button icon={CakeSlice} onClick={onYes}>
          Sí, deseo otro pastel
        </Button>
        <Button variant="secondary" icon={MessageCircle} onClick={onNo}>
          No, finalizar pedido
        </Button>
      </div>
    </Card>
  )
}
