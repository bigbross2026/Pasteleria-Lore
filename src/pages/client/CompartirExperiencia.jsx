import { useNavigate } from 'react-router-dom'
import { Heart } from 'lucide-react'
import BackToHomeLink from '../../components/order/BackToHomeLink'
import ShareExperienceForm from '../../components/order/ShareExperienceForm'

// Página a la que apunta el enlace fácil de compartir (ver botón
// "Copiar enlace para compartir" en el panel admin → Clientes
// Satisfechos). Al abrirla, va directo al formulario de mensaje + fotos,
// sin que el cliente tenga que navegar por el resto del sitio primero.
export default function CompartirExperiencia() {
  const navigate = useNavigate()

  return (
    <div>
      <BackToHomeLink />
      <div className="max-w-lg mx-auto px-5 py-10 text-center">
        <Heart size={36} className="mx-auto mb-3 text-primary" strokeWidth={1.5} />
        <h1 className="text-2xl font-semibold mb-2">¡Comparte tu experiencia!</h1>
        <p className="text-text-muted">
          Cuéntanos cómo fue tu experiencia con tu pastel y comparte tus fotos. Tu mensaje quedará pendiente de
          aprobación y no se mostrará tu nombre.
        </p>
      </div>
      <ShareExperienceForm open onClose={() => navigate('/')} />
    </div>
  )
}
