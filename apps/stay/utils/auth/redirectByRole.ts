import type { Usuario } from '@stay/auth';

/**
 * Decide la ruta de inicio según el rol del usuario autenticado.
 * - Propietario  -> área de propietario (dashboard).
 * - Usuario/otro -> home de usuario (tabs).
 */
export function homeRouteForUser(usuario: Usuario | null): string {
  if (usuario?.rol === 'Propietario') {
    return '/(owner)/(tabs)/dashboard';
  }
  return '/(tabs)/home';
}
