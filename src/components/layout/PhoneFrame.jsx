// Fuerza que TODA la aplicación (cliente y admin) se vea siempre como una
// app de celular en vertical, sin importar el tamaño de pantalla desde
// donde se abra. En un celular real no se nota ningún cambio (el ancho ya
// coincidía). En una computadora, el contenido queda centrado dentro de
// un ancho fijo de celular, con una tarjeta/marco alrededor para que se
// note claramente que es una app móvil y no una página de escritorio.
export default function PhoneFrame({ children }) {
  return (
    <div className="min-h-screen w-full bg-[#15141a] flex justify-center sm:py-6">
      <div
        className="w-full max-w-[430px] h-screen overflow-y-auto bg-background sm:rounded-[2rem] sm:shadow-2xl relative theme-transition"
        // El transform (aunque no mueve nada visualmente) convierte a este
        // div en el "contenedor" real de cualquier elemento con position:
        // fixed dentro de la app (botón flotante de total, notificaciones,
        // modales). Así, esos elementos quedan pegados dentro del marco
        // del celular en vez de pegarse a la ventana completa del
        // navegador cuando se ve en una pantalla grande de computadora.
        style={{ transform: 'translateZ(0)' }}
      >
        {children}
      </div>
    </div>
  )
}
