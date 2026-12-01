const API = import.meta.env.VITE_API_URL || '';
export async function request(path, options = {}) {
  const token = localStorage.getItem('sf_token');
  const response = await fetch(`${API}/api${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}), ...options.headers }
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || 'Something went wrong.');
  return data;
}
