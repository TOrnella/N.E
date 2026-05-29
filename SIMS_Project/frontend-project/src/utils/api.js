import axios from 'axios';

const API = axios.create({
  baseURL: '/api',
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' }
});

export const authAPI = {
  register: (data) => API.post('/auth/register', data),
  login: (data) => API.post('/auth/login', data),
  logout: () => API.post('/auth/logout'),
  getMe: () => API.get('/auth/me'),
  forgotPassword: (data) => API.post('/auth/forgot-password', data),
  resetPassword: (data) => API.post('/auth/reset-password', data),
};

export const sparePartAPI = {
  create: (data) => API.post('/spare-parts', data),
  getAll: () => API.get('/spare-parts'),
  getById: (id) => API.get(`/spare-parts/${id}`),
};

export const stockInAPI = {
  create: (data) => API.post('/stock-in', data),
  getAll: () => API.get('/stock-in'),
};

export const stockOutAPI = {
  create: (data) => API.post('/stock-out', data),
  getAll: () => API.get('/stock-out'),
  getById: (id) => API.get(`/stock-out/${id}`),
  update: (id, data) => API.put(`/stock-out/${id}`, data),
  delete: (id) => API.delete(`/stock-out/${id}`),
};

export const reportAPI = {
  dailyStockStatus: (date) => API.get(`/reports/daily-stock-status?date=${date || ''}`),
  dailyStockOutReport: (date) => API.get(`/reports/daily-stock-out-report?date=${date || ''}`),
};

export default API;
