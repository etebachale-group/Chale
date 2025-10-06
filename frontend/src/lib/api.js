const BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

async function request(path, options = {}, auth = false) {
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  if (auth) {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    if (token) headers['Authorization'] = `Bearer ${token}`;
  }
  const res = await fetch(BASE + path, { ...options, headers });
  if (!res.ok) throw new Error((await res.json()).message || 'Request error');
  return res.json();
}

export const api = {
  get: (path) => request(path),
  post: (path, body, auth=false) => request(path, { method: 'POST', body: JSON.stringify(body) }, auth),
  upload: async (path, formData, auth=false) => {
    const headers = {};
    if (auth) {
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
      if (token) headers['Authorization'] = `Bearer ${token}`;
    }
    const res = await fetch(BASE + path, { method: 'POST', body: formData, headers });
    if (!res.ok) throw new Error((await res.json()).message || 'Upload error');
    return res.json();
  }
};
