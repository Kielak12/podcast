// utils.js - shared helpers for Pages Functions
export function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8' }
  });
}

export function unauthorized() {
  return new Response('Unauthorized', { status: 401, headers: { 'WWW-Authenticate': 'Basic realm="Admin"' } });
}

export function isAuthorized(request, env) {
  // Basic Auth check against env.ADMIN_USER / env.ADMIN_PASS
  const header = request.headers.get('Authorization') || '';
  if (!header.startsWith('Basic ')) return false;
  try {
    const decoded = atob(header.replace('Basic ', ''));
    const [u, p] = decoded.split(':');
    return u === env.ADMIN_USER && p === env.ADMIN_PASS;
  } catch (e) {
    return false;
  }
}
