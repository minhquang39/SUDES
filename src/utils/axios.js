import axios from 'axios'
import { logError } from '@/utils/logger'

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
})

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    // Nếu là FormData, không set Content-Type để browser tự set
    if (config.data instanceof FormData) {
      delete config.headers['Content-Type']
    }

    return config
  },
  (error) => Promise.reject(error),
)

// Response interceptor
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    logError('API Error:', {
      url: error.config?.url,
      method: error.config?.method,
      status: error.response?.status,
      data: error.response?.data,
    })

    if (error.response?.status === 401) {
      // Token hết hạn hoặc không hợp lệ — dùng Vue Router để redirect,
      // tránh reload toàn trang và mất Vue state
      localStorage.removeItem('token')
      const { default: router } = await import('@/router')
      router.push({ name: 'login' })
    } else if (error.response?.status === 403) {
      logError('Access forbidden:', error.config?.url)
    } else if (error.response?.status === 404) {
      logError('Resource not found:', error.config?.url)
    } else if (error.response?.status === 500) {
      logError('Server error:', error.config?.url)
    }

    return Promise.reject(error)
  },
)

export default apiClient
