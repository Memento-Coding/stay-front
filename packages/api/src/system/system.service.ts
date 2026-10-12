// Health check del pipeline (GET /hello).

import { apiFetch } from '@stay/query';

export interface HelloResponse {
  message?: string;
  [key: string]: unknown;
}

/** GET /hello — Verifica que el pipeline responde. Público. */
export function getHello(signal?: AbortSignal): Promise<HelloResponse> {
  return apiFetch<HelloResponse>('/hello', {
    method: 'GET',
    auth: false,
    signal,
  });
}
