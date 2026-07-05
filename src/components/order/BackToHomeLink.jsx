import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function BackToHomeLink() {
  return (
    <Link to="/" className="inline-flex items-center gap-1 text-sm text-text-muted hover:text-primary px-5 pt-5">
      <ArrowLeft size={16} /> Volver al inicio
    </Link>
  )
}
