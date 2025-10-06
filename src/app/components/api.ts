import axios from 'axios';

const API_BASE_URL = 'https://cis.kku.ac.th/api'; 
const API_KEY = "cb48050b14d3f1d64cc45c68e2b569db95ec6d8bd9ec0f195a339cbb24ef27e1"; 

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    // เพิ่ม API Key ใน Header ของทุก Request
    'X-API-Key': API_KEY, 
  },
});

// Interceptor เพื่อแนบ JWT Token ไปกับทุก Request
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('jwt_token');
    if (token) {
      // เพิ่ม JWT Token ในรูปแบบ Bearer
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export { api };