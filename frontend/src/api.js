const API_BASE = 'http://localhost:8000/api'

export function getAccess() { return localStorage.getItem('access') }
export function getRefresh() { return localStorage.getItem('refresh') }
export function setTokens(access, refresh) {
  localStorage.setItem('access', access)
  localStorage.setItem('refresh', refresh)
}
export function clearTokens() {
  localStorage.removeItem('access')
  localStorage.removeItem('refresh')
}

export async function login(username, password) {
  const res = await fetch(`${API_BASE}/token/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  })
  if (!res.ok) throw new Error('Invalid username or password')
  const data = await res.json()
  setTokens(data.access, data.refresh)
  return data
}

export async function register(username, email, password) {
  const res = await fetch(`${API_BASE}/register/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, email, password }),
  })
  if (!res.ok) {
    const err = await res.json()
    throw new Error(Object.values(err).flat().join(' '))
  }
  return res.json()
}

async function refreshAccessToken() {
  const refresh = getRefresh()
  if (!refresh) throw new Error('No refresh token')
  const res = await fetch(`${API_BASE}/token/refresh/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refresh }),
  })
  if (!res.ok) {
    clearTokens()
    throw new Error('Session expired, please log in again')
  }
  const data = await res.json()
  localStorage.setItem('access', data.access)
  return data.access
}

export async function fetchPosts(params = '') {
  const res = await fetch(`${API_BASE}/posts/${params}`)
  if (!res.ok) throw new Error('Failed to load posts')
  return res.json()
}

export async function fetchPost(id) {
  const res = await fetch(`${API_BASE}/posts/${id}/`)
  if (!res.ok) throw new Error('Post not found')
  return res.json()
}

export async function fetchMyPosts() {
  const res = await authFetch(`${API_BASE}/posts/?mine=true`)
  if (!res.ok) throw new Error('Failed to load your posts')
  return res.json()
}

export async function createPost(formData) {
  const res = await authFetch(`${API_BASE}/posts/`, { method: 'POST', body: formData })
  if (!res.ok) throw new Error('Failed to create post')
  return res.json()
}

export async function updatePost(id, formData) {
  const res = await authFetch(`${API_BASE}/posts/${id}/`, { method: 'PATCH', body: formData })
  if (!res.ok) throw new Error('Failed to update post')
  return res.json()
}

export async function fetchCategories() {
  const res = await fetch(`${API_BASE}/categories/`)
  if (!res.ok) throw new Error('Failed to load categories')
  return res.json()
}

export async function fetchComments(postId) {
  const res = await fetch(`${API_BASE}/comments/?post=${postId}`)
  if (!res.ok) throw new Error('Failed to load comments')
  return res.json()
}

export async function postComment(postId, content) {
  const res = await authFetch(`${API_BASE}/comments/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ post: postId, content }),
  })
  if (!res.ok) throw new Error('Failed to post comment')
  return res.json()
}

async function authFetch(url, options = {}) {
  let access = getAccess()
  const headers = { ...options.headers, Authorization: `Bearer ${access}` }
  let res = await fetch(url, { ...options, headers })

  if (res.status === 401) {
    access = await refreshAccessToken()
    res = await fetch(url, { ...options, headers: { ...options.headers, Authorization: `Bearer ${access}` } })
  }

  return res
}