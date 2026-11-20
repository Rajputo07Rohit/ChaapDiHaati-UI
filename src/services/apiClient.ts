import axios, { isAxiosError } from 'axios';
import { API_BASE_URL } from '@/utils/constants';

export { isApiConfigured } from '@/utils/constants';

export const apiClient = axios.create({
  baseURL: API_BASE_URL || undefined,
  timeout: 15_000,
  headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
});

/** Convert any thrown value into a message that is safe to show to visitors. */
export function getErrorMessage(error: unknown): string {
  if (isAxiosError(error)) {
    if (error.code === 'ECONNABORTED') return 'The request timed out. Please try again.';
    if (!error.response)
      return 'We couldn’t reach our server. Check your connection and try again.';
    const data = error.response.data as { message?: unknown } | undefined;
    if (typeof data?.message === 'string' && error.response.status < 500) return data.message;
    if (error.response.status === 429)
      return 'Too many attempts. Please wait a minute and try again.';
    return 'Something went wrong on our side. Please try again or call us.';
  }
  return 'Something went wrong. Please try again or call us.';
}
