export { queryClient } from './queryClient';
export { QueryProvider } from './QueryProvider';
export { apiFetch, apiClient, ApiError } from './httpClient';
export type { RequestOptions } from './httpClient';

// Re-export de los hooks principales de TanStack Query para consumo
// centralizado desde @stay/query (evita importar @tanstack/react-query
// directamente en cada feature).
export {
  useQuery,
  useMutation,
  useQueryClient,
  useInfiniteQuery,
  useQueries,
} from '@tanstack/react-query';
export type {
  UseQueryOptions,
  UseMutationOptions,
  UseQueryResult,
  UseMutationResult,
} from '@tanstack/react-query';
