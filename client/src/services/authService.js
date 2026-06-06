// src/services/authService.js
import axios from 'axios';
import { API_BASE_URL } from '../constants/api.js';

// Create an axios instance with default config.
// Every API call uses this instead of raw axios.
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Interceptor: automatically attach JWT token to every request.
// This runs before every API call goes out.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;