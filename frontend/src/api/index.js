import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_URL || '/api'

// ─── Axios Instance ───────────────────────────────────────────
const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
})

// ─── Request Interceptor: attach JWT ─────────────────────────
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
  },
  (error) => Promise.reject(error)
)

// ─── Response Interceptor: auto-logout on 401 ────────────────
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      if (!window.location.pathname.includes('/login')) {
        window.location.href = '/login'
      }
    }
    return Promise.reject(error)
  }
)

// ─── Auth API ─────────────────────────────────────────────────
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login:    (data) => api.post('/auth/login', data),
  getMe:    ()     => api.get('/auth/me'),
}

// ─── Projects API ─────────────────────────────────────────────
export const projectsAPI = {
  getAll:   ()     => api.get('/projects'),
  getById:  (id)   => api.get(`/projects/${id}`),
  create:   (data) => api.post('/projects', data),
  delete:   (id)   => api.delete(`/projects/${id}`),
}

// ─── Tasks API ────────────────────────────────────────────────
export const tasksAPI = {
  getByProject: (projectId, status) =>
    api.get('/tasks', {
      params: { projectId, ...(status && status !== 'All' ? { status } : {}) },
    }),
  create: (data)        => api.post('/tasks', data),
  update: (id, data)    => api.patch(`/tasks/${id}`, data),
  delete: (id)          => api.delete(`/tasks/${id}`),
}

// ─── Users API ────────────────────────────────────────────────
export const usersAPI = {
  getAll: () => api.get('/users'),
}

export default api
