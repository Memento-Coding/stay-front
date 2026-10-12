import type { Usuario } from '@stay/auth';

/**
 * Destino "final" según el rol del usuario autenticado (ya con preferencias).
 * - Propietario  -> área de propietario (dashboard).
 * - Usuario/otro -> home de usuario (tabs).
 */
export function homeRouteForUser(usuario: Usuario | null): string {
  if (usuario?.rol === 'Propietario') {
    return '/(owner)/(tabs)/dashboard';
  }
  return '/(tabs)/home';
}

/**
 * Ruta inmediata tras autenticarse.
 * - Sin rol      -> onboarding de tipo de cuenta (usuario recién creado).
 * - Propietario  -> va directo a su área.
 * - Usuario/otro -> pasa por la pantalla de preferencias, que decide si
 *   mostrarlas (usuario nuevo) o continuar al home (ya configuradas).
 */
export function postAuthRoute(usuario: Usuario | null): string {
  if (usuario?.rol == null) {
    return '/onboarding/seleccion-cuenta';
  }
  if (usuario.rol === 'Propietario') {
    return '/(owner)/(tabs)/dashboard';
  }
  return '/preferencias';
}
