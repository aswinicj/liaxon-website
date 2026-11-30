// All calls to the Python (Flask) backend live here.
const BASE = import.meta.env.VITE_API_URL || ''

export async function sendContact(form) {
  const res = await fetch(`${BASE}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(form),
  })
  const data = await res.json().catch(() => ({}))
  return { ok: res.ok, ...data }
}
