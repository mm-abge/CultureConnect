import axios from 'axios';

const API = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token to every request if available
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('cc_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// --- Areas ---
export const getAreas = () => API.get('/areas');
export const createArea = (data) => API.post('/areas', data);
export const updateArea = (id, data) => API.put(`/areas/${id}`, data);
export const deleteArea = (id) => API.delete(`/areas/${id}`);

// --- SMEs ---
export const getSMEs = () => API.get('/smes');
export const getSME = (id) => API.get(`/smes/${id}`);
export const createSME = (data) => API.post('/smes', data);
export const updateSME = (id, data) => API.put(`/smes/${id}`, data);
export const deleteSME = (id) => API.delete(`/smes/${id}`);

// --- Products ---
export const getProducts = (params) => API.get('/products', { params });
export const getProduct = (id) => API.get(`/products/${id}`);
export const getCategories = () => API.get('/products/categories');
export const createProduct = (data) => API.post('/products', data);
export const updateProduct = (id, data) => API.put(`/products/${id}`, data);
export const deleteProduct = (id) => API.delete(`/products/${id}`);

// --- Residents ---
export const getResidents = () => API.get('/residents');
export const getResident = (id) => API.get(`/residents/${id}`);
export const createResident = (data) => API.post('/residents', data);
export const updateResident = (id, data) => API.put(`/residents/${id}`, data);
export const deleteResident = (id) => API.delete(`/residents/${id}`);

// --- Votes ---
export const getVotes = () => API.get('/votes');
export const getVotesByResident = (residentId) => API.get(`/votes/resident/${residentId}`);
export const castVote = (data) => API.post('/votes', data);
export const deleteVote = (id) => API.delete(`/votes/${id}`);

// --- Leaderboard ---
export const getLeaderboard = () => API.get('/leaderboard');

export default API;
