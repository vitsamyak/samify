const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || '/api';

export class APIError extends Error {
  constructor(public message: string, public status: number, public data?: any) {
    super(message);
    this.name = 'APIError';
  }
}

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = `${BACKEND_URL}${endpoint}`;
  const headers = new Headers(options.headers || {});
  
  if (!headers.has('Content-Type') && options.body && typeof options.body === 'string') {
    headers.set('Content-Type', 'application/json');
  }

  const response = await fetch(url, {
    ...options,
    headers,
    credentials: options.credentials || 'include', // Important for sending/receiving cookies
  });

  let data;
  try {
    data = await response.json();
  } catch (err) {
    // Some endpoints like logout might not return JSON or might return 204 No Content
    data = null;
  }

  if (!response.ok) {
    let errorMsg = 'An API error occurred';
    if (typeof data?.error === 'string') {
      errorMsg = data.error;
    } else if (typeof data?.error?.message === 'string') {
      errorMsg = data.error.message;
    } else if (typeof data?.message === 'string') {
      errorMsg = data.message;
    } else if (response.statusText) {
      errorMsg = response.statusText;
    }
    
    throw new APIError(errorMsg, response.status, data);
  }

  // Our backend sends { success: true, data: ... }
  if (data && data.success !== undefined && data.data !== undefined) {
    return data.data as T;
  }

  return data as T;
}

export const apiClient = {
  get: <T>(endpoint: string, options?: RequestInit) => request<T>(endpoint, { ...options, method: 'GET' }),
  post: <T>(endpoint: string, body?: any, options?: RequestInit) => request<T>(endpoint, { 
    ...options, 
    method: 'POST', 
    body: body ? JSON.stringify(body) : undefined 
  }),
  put: <T>(endpoint: string, body?: any, options?: RequestInit) => request<T>(endpoint, { 
    ...options, 
    method: 'PUT', 
    body: body ? JSON.stringify(body) : undefined 
  }),
  delete: <T>(endpoint: string, options?: RequestInit) => request<T>(endpoint, { ...options, method: 'DELETE' }),
};
