import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage'
import { storage } from '../firebase/config'

// Límite conservador para no generar archivos pesados en el panel (pedido
// explícito de "evitar archivos demasiado pesados" y de mitigar subida de
// archivos maliciosos: solo imágenes, y con un tope de tamaño).
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024 // 5 MB
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']

export function validateImageFile(file) {
  if (!file) return 'No se seleccionó ningún archivo.'
  if (!ALLOWED_TYPES.includes(file.type)) return 'Solo se permiten imágenes JPG, PNG, WEBP o GIF.'
  if (file.size > MAX_FILE_SIZE_BYTES) return 'La imagen no debe superar 5 MB.'
  return null
}

// Sube una imagen a Storage bajo una carpeta lógica (ej. "designs",
// "logos", "testimonials", "products", "promotions") y devuelve su URL
// pública de descarga, lista para guardar en el documento de Firestore
// correspondiente.
// Si Firebase Storage no responde (reglas no publicadas, sin conexión,
// bucket mal configurado, etc.), esta función antes se quedaba esperando
// para siempre y el botón mostraba "Subiendo…" sin fin. Ahora, si pasan
// más de 20 segundos sin respuesta, se cancela y se avisa con un mensaje
// claro en vez de dejar la interfaz colgada.
function withTimeout(promise, ms, timeoutMessage) {
  return Promise.race([
    promise,
    new Promise((_, reject) => setTimeout(() => reject(new Error(timeoutMessage)), ms))
  ])
}

export async function uploadImage(file, folder) {
  const error = validateImageFile(file)
  if (error) throw new Error(error)

  const safeName = file.name.replace(/[^a-zA-Z0-9.\-_]/g, '_')
  const path = `${folder}/${Date.now()}-${safeName}`
  const storageRef = ref(storage, path)

  try {
    await withTimeout(
      uploadBytes(storageRef, file),
      20000,
      'La subida tardó demasiado. Verifica que las reglas de Storage estén publicadas en Firebase Console y que tengas conexión a internet.'
    )
    const url = await withTimeout(
      getDownloadURL(storageRef),
      15000,
      'No se pudo obtener el enlace de la imagen. Intenta de nuevo.'
    )
    return { url, path }
  } catch (err) {
    if (err.code === 'storage/unauthorized') {
      throw new Error(
        'No autorizado para subir archivos. Verifica que publicaste storage.rules en Firebase Console y que iniciaste sesión como administrador.'
      )
    }
    throw err
  }
}

export async function deleteImage(path) {
  if (!path) return
  try {
    await deleteObject(ref(storage, path))
  } catch (err) {
    // No es crítico si ya no existe o falla el borrado del archivo.
    console.warn('No se pudo eliminar la imagen del almacenamiento:', err.message)
  }
}
