import { useCallback, useEffect, useState } from 'react';
import * as Location from 'expo-location';

export interface Coords {
  lat: number;
  lon: number;
}

export type LocationStatus =
  | 'idle'
  | 'requesting'
  | 'granted'
  | 'denied'
  | 'error';

interface UseCurrentLocationResult {
  coords: Coords | null;
  status: LocationStatus;
  error: string | null;
  /** Vuelve a solicitar permiso + ubicación (p.ej. tras un reintento). */
  retry: () => Promise<void>;
}

/**
 * Pide el permiso de ubicación y obtiene las coordenadas actuales.
 * Se dispara automáticamente al montar (ideal para el módulo de itinerarios).
 */
export function useCurrentLocation(auto = true): UseCurrentLocationResult {
  const [coords, setCoords] = useState<Coords | null>(null);
  const [status, setStatus] = useState<LocationStatus>('idle');
  const [error, setError] = useState<string | null>(null);

  const request = useCallback(async () => {
    setStatus('requesting');
    setError(null);
    try {
      const { status: perm } = await Location.requestForegroundPermissionsAsync();
      if (perm !== 'granted') {
        setStatus('denied');
        setError('Necesitamos tu ubicación para generar itinerarios cercanos.');
        return;
      }

      const pos = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      setCoords({ lat: pos.coords.latitude, lon: pos.coords.longitude });
      setStatus('granted');
    } catch {
      setStatus('error');
      setError('No se pudo obtener tu ubicación. Inténtalo de nuevo.');
    }
  }, []);

  useEffect(() => {
    if (auto) {
      void request();
    }
  }, [auto, request]);

  return { coords, status, error, retry: request };
}
