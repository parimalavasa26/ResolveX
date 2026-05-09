import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

// Create a reusable axios instance with default config
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 5000, // 5s — fail fast, show error sooner
});

// Request interceptor — attach auth token automatically
api.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('resolvex_token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor — handle errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // If 401, clear token and redirect to login
      if (error.response.status === 401 && typeof window !== 'undefined') {
        localStorage.removeItem('resolvex_token');
        localStorage.removeItem('resolvex_user');
        // Don't redirect if already on login page
        if (!window.location.pathname.includes('/login')) {
          window.location.href = '/login';
        }
      }
    }
    return Promise.reject(error);
  }
);

// ─── Auth API ──────────────────────────────────
export const authAPI = {
  register: (data: { name: string; email: string; password: string; role?: string }) =>
    api.post('/auth/register', data),

  login: (data: { email: string; password: string }) =>
    api.post('/auth/login', data),

  getMe: () =>
    api.get('/auth/me'),
};

// ─── Complaints API ───────────────────────────
export const complaintsAPI = {
  getAll: (params?: { status?: string; category?: string; priority?: string; page?: number; limit?: number }) =>
    api.get('/complaints', { params }),

  getById: (id: string) =>
    api.get(`/complaints/${id}`),

  create: (data: {
    title: string;
    description: string;
    category: string;
    priority?: string;
    location?: { address: string; coordinates?: { lat: number; lng: number } };
    anonymous?: boolean;
  }) =>
    api.post('/complaints', data),

  updateStatus: (id: string, data: { status: string; comment?: string }) =>
    api.put(`/complaints/${id}/status`, data),

  delete: (id: string) =>
    api.delete(`/complaints/${id}`),

  getAnalytics: () =>
    api.get('/complaints/analytics/summary'),
};

// ─── Notifications API ────────────────────────
export const notificationsAPI = {
  getAll: () =>
    api.get('/notifications'),

  markAsRead: (id: string) =>
    api.put(`/notifications/${id}/read`),

  markAllAsRead: () =>
    api.put('/notifications/read-all'),
};

export default api;
