/**
 * Verifica si el estado de un personaje es "Alive"
 * @param status - Estado del personaje
 * @returns true si el personaje está vivo, false en caso contrario
 */
export function isAlive(status: string): boolean {
  return status === 'Alive';
}

/**
 * Verifica si el estado de un personaje es "Dead"
 * @param status - Estado del personaje
 * @returns true si el personaje está muerto, false en caso contrario
 */
export function isDead(status: string): boolean {
  return status === 'Dead';
}

/**
 * Verifica si el estado de un personaje es desconocido
 * @param status - Estado del personaje
 * @returns true si el estado es desconocido, false en caso contrario
 */
export function isUnknown(status: string): boolean {
  return status === 'unknown';
}

/**
 * Obtiene el color asociado al estado de un personaje
 * @param status - Estado del personaje
 * @returns Clase CSS del color correspondiente
 */
export function getStatusColor(status: string): string {
  switch (status) {
    case 'Alive':
      return 'text-green-600';
    case 'Dead':
      return 'text-red-600';
    case 'unknown':
      return 'text-gray-500';
    default:
      return 'text-gray-500';
  }
}

/**
 * Trunca un texto a una longitud máxima con puntos suspensivos
 * @param text - Texto a truncar
 * @param maxLength - Longitud máxima
 * @returns Texto truncado
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
}
