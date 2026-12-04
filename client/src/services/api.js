const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/$/, '');

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: { Accept: 'application/json', ...(options.headers || {}) },
    });
  } catch {
    throw new Error(`Could not connect to the library server at ${API_URL}. Check that the NestJS API is running.`);
  }

  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try {
      const body = await response.json();
      if (Array.isArray(body.message)) message = body.message.join(', ');
      else if (body.message) message = body.message;
    } catch {
      // Keep the status-based message when the response is not JSON.
    }
    throw new Error(message);
  }
  return response.json();
}

export function getBooks({ genreId, search } = {}) {
  const params = new URLSearchParams({ page: '1', limit: '100' });
  if (genreId) params.set('genreId', genreId);
  if (search?.trim()) params.set('search', search.trim());
  return request(`/books?${params.toString()}`);
}

export function getBook(id) {
  return request(`/books/${encodeURIComponent(id)}`);
}

export function getGenres() {
  return request('/genres');
}

export function login(credentials) {
  return request('/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  });
}

export function register(details) {
  return request('/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(details),
  });
}

export function createSpaceBooking(booking) {
  const token = localStorage.getItem('access_token');
  return request('/spaces/bookings', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(booking),
  });
}
