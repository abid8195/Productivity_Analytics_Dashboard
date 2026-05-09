// ============================================================
// API client — all HTTP calls to the backend in one place
// ============================================================

import { TOKEN_KEY } from '../utils/constants';

// Backend URL — configurable via env variable for production
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

/** Helper: get the stored auth token */
function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

/** Helper: make an authenticated or unauthenticated request */
async function request(endpoint, options = {}) {
  const { auth = true, body, ...fetchOptions } = options;

  const headers = {
    'Content-Type': 'application/json',
    ...fetchOptions.headers,
  };

  if (auth) {
    const token = getToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }

  const res = await fetch(`${BASE_URL}${endpoint}`, {
    ...fetchOptions,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  // Safely parse JSON — handle non-JSON responses gracefully
  let data;
  try {
    data = await res.json();
  } catch {
    // Response wasn't JSON (e.g., 502 HTML page)
    if (!res.ok) {
      throw new Error(`Server error (${res.status}). Please try again later.`);
    }
    return {};
  }

  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status}).`);
  }

  return data;
}

// ---- Auth ----

export function signup({ name, email, password }) {
  return request('/auth/signup', {
    method: 'POST',
    body: { name, email, password },
    auth: false,
  });
}

export function login({ email, password }) {
  return request('/auth/login', {
    method: 'POST',
    body: { email, password },
    auth: false,
  });
}

export function getMe() {
  return request('/auth/me');
}

// ---- Entries ----

export function fetchEntries() {
  return request('/entries');
}

export function createEntry(entry) {
  return request('/entries', {
    method: 'POST',
    body: entry,
  });
}

export function updateEntry(id, updates) {
  return request(`/entries/${id}`, {
    method: 'PUT',
    body: updates,
  });
}

export function deleteEntry(id) {
  return request(`/entries/${id}`, {
    method: 'DELETE',
  });
}
