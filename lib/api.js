const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:4000').replace(/\/+$/, '');
export const SESSION_EXPIRED_EVENT = 'mesasync:session-expired';
export const TOKEN_STORAGE_KEY = 'mesasync.token';

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export async function apiRequest(path, { method = 'GET', body, requireAuth = true } = {}) {
  const headers = {};
  const token = sessionStorage.getItem(TOKEN_STORAGE_KEY);

  if (requireAuth && token) {
    headers.Authorization = `Bearer ${token}`;
  }

  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error('Não foi possível conectar à API. Verifique se ela está ativa e se VITE_API_URL está correto.');
    }

    throw error;
  }

  const responseText = await response.text();
  const data = responseText ? JSON.parse(responseText) : null;

  if (!response.ok) {
    if (response.status === 401 && requireAuth) {
      window.dispatchEvent(new Event(SESSION_EXPIRED_EVENT));
    }

    const message =
      data && (typeof data.error === 'string' || typeof data.mensagem === 'string')
        ? data.error || data.mensagem
        : `A API respondeu com o status ${response.status}.`;

    throw new ApiError(message, response.status);
  }

  return data;
}
