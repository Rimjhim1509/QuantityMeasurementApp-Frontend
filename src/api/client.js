/**
 * api/client.js
 * Central HTTP client — aligned with backend endpoints.
 *
 * Backend auth endpoints  (AuthController):
 *   POST /api/v1/auth/signup   { name, email, password } → UserDto { name, email }
 *   POST /api/v1/auth/login    { email, password }       → plain JWT string
 *
 * Removed (no backend endpoint):
 *   - getProfile()      (/auth/me does not exist)
 *   - forgotPassword()  (/auth/forgotPassword does not exist)
 *   - resetPassword()   (/auth/resetPassword does not exist)
 */

export const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:8080';

const BASE_URL = `${API_BASE}/api/v1`;

// ── TOKEN HELPERS ─────────────────────────────────────────────
export function getToken() {
  return localStorage.getItem('qm_token');
}

export function setToken(t) {
  if (t) localStorage.setItem('qm_token', t);
  else localStorage.removeItem('qm_token');
}

export function clearToken() {
  setToken(null);
}

/**
 * Decode JWT payload client-side (no signature verification).
 * The backend stores email as the JWT subject ("sub") claim.
 * Returns { sub, exp, iat } or null on error.
 */
export function decodeToken(token) {
  if (!token) return null;
  try {
    const payload = token.split('.')[1];
    return JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/')));
  } catch {
    return null;
  }
}

// ── INTERNAL HELPERS ──────────────────────────────────────────
function _headers(auth = false, includeContentType = true) {
  const h = {};
  if (includeContentType) h['Content-Type'] = 'application/json';
  if (auth) {
    const token = getToken();
    if (token) h['Authorization'] = `Bearer ${token}`;
  }
  return h;
}

async function _handle(res) {
  if (!res.ok) {
    let msg = `Request failed (${res.status})`;
    try {
      const body = await res.json();
      msg = body.message || body.error || msg;
    } catch (_) {
      msg = res.statusText || msg;
    }
    throw new Error(msg);
  }
  const text = await res.text();
  if (!text) return {};
  try { return JSON.parse(text); } catch { return text; }
}

async function _get(path, auth = true) {
  const res = await fetch(`${BASE_URL}${path}`, { headers: _headers(auth, false) });
  return _handle(res);
}

async function _post(path, body, auth = false) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method: 'POST',
    headers: _headers(auth),
    body: JSON.stringify(body),
  });
  return _handle(res);
}

// ── AUTH ──────────────────────────────────────────────────────

/**
 * Register a new user.
 * Endpoint: POST /api/v1/auth/signup
 * Returns UserDto { name, email } — no token is issued on signup.
 * Caller should redirect to /login after success.
 */
export async function register(name, email, password) {
  return _post('/auth/signup', { name, email, password });
}

/**
 * Login with email + password.
 * Endpoint: POST /api/v1/auth/login
 * Backend returns the JWT as a plain string (JSON-serialised quoted string).
 * Stores the token in localStorage and returns it.
 */
export async function login(email, password) {
  const result = await _post('/auth/login', { email, password });
  // Spring serialises a plain String as "eyJ..." — JSON.parse returns it as a string
  const token = typeof result === 'string' ? result : null;
  if (token) setToken(token);
  return token;
}

// ── QUANTITY OPERATIONS ───────────────────────────────────────

/**
 * Perform a measurement operation.
 * operation: 'compare' | 'convert' | 'add' | 'subtract' | 'divide'
 * dto: QuantityInputDTO { thisQuantityDTO, thatQuantityDTO[, targetQuantityDTO] }
 */
export async function measure(operation, dto) {
  return _post(`/quantities/${operation}`, dto, true);
}

// ── HISTORY ───────────────────────────────────────────────────

/** GET /api/v1/quantities/history/operation/{operation} */
export async function historyByOperation(operation) {
  return _get(`/quantities/history/operation/${operation}`, true);
}

/** GET /api/v1/quantities/history/type/{type} */
export async function historyByType(measurementType) {
  return _get(`/quantities/history/type/${measurementType}`, true);
}

/** GET /api/v1/quantities/count/{operation} */
export async function operationCount(operation) {
  return _get(`/quantities/count/${operation}`, true);
}

/** GET /api/v1/quantities/history/errored */
export async function historyErrored() {
  return _get('/quantities/history/errored', true);
}
