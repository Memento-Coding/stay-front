import { QueryClient } from '@tanstack/react-query';

/**
 * Instancia única de QueryClient para toda la app (server state).
 * Se crea a nivel de módulo, igual que el ldClient de LaunchDarkly.
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // En móvil no hay "focus" de ventana; evitamos refetch agresivos.
      refetchOnWindowFocus: false,
      // Reintenta una vez ante fallos de red transitorios.
      retry: 1,
      // Considera los datos frescos por 1 minuto.
      staleTime: 60 * 1000,
    },
    mutations: {
      retry: 0,
    },
  },
});
