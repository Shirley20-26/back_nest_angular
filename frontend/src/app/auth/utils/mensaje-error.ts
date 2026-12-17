import { HttpErrorResponse } from '@angular/common/http';

// Convierte un error HTTP del backend en un texto que se puede mostrar en pantalla
export function mensajeError(err: unknown): string {
  if (err instanceof HttpErrorResponse) {
    if (err.status === 0) {
      return 'No hay conexión con el servidor. Revisa que el backend esté encendido en el puerto 3000.';
    }
    const mensaje = err.error?.message;
    if (Array.isArray(mensaje)) {
      return mensaje.join('. ');
    }
    if (typeof mensaje === 'string') {
      return mensaje;
    }
  }
  return 'Ocurrió un error inesperado.';
}
