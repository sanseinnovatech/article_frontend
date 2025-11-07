
const API_BASE = import.meta.env.VITE_API_BASE || 'http://127.0.0.1:8000'

async function http(path, opts = {}){
  const res = await fetch(API_BASE + path, {
    headers: { 'Content-Type': 'application/json', ...(opts.headers||{}) },
    ...opts,
    body: opts.body ? JSON.stringify(opts.body) : undefined
  })
  if(!res.ok){
    const text = await res.text()
    throw new Error(`HTTP ${res.status}: ${text}`)
  }
  if(res.status === 204) return null
  return res.json()
}

export const ArticleAPI = {
  create: (data) => http('/article/', { method: 'POST', body: data }),
  list: ({limit, offset, status, category, q, order_by}) => {
    let qs = new URLSearchParams()
    if(status) qs.set('status', status)
    if(category) qs.set('category', category)
    if(q) qs.set('q', q)
    if(order_by) qs.set('order_by', order_by)
    return http(`/article/${limit}/${offset}?` + qs.toString(), { method:'GET' })
  },
  get: (id) => http(`/article/${id}`, { method:'GET' }),
  update: (id, patch) => http(`/article/${id}`, { method:'PATCH', body: patch }),
  remove: (id) => http(`/article/${id}`, { method:'DELETE' }),
}
