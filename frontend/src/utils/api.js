import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || '/api'
});

API.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

API.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// Properties
export const getProperties = (params) => API.get('/properties', { params });
export const getProperty = (id) => API.get(`/properties/${id}`);
export const createProperty = (data) => API.post('/properties', data, { headers: { 'Content-Type': 'multipart/form-data' } });
export const updateProperty = (id, data) => API.put(`/properties/${id}`, data);
export const deleteProperty = (id) => API.delete(`/properties/${id}`);
export const getOwnerProperties = () => API.get('/properties/my-listings');
export const toggleSaveProperty = (id) => API.post(`/properties/${id}/save`);
export const getFeaturedProperties = () => API.get('/properties/featured');

// Auth
export const getMe = () => API.get('/auth/me');
export const updateProfile = (data) => API.put('/auth/profile', data);
export const changePassword = (data) => API.put('/auth/password', data);

// Users
export const getSavedProperties = () => API.get('/users/saved-properties');

// Inquiries
export const createInquiry = (data) => API.post('/inquiries', data);
export const getMyInquiries = () => API.get('/inquiries/my');
export const getOwnerInquiries = () => API.get('/inquiries/owner');
export const updateInquiryStatus = (id, status) => API.put(`/inquiries/${id}`, { status });

// Messages
export const sendMessage = (data) => API.post('/messages', data);
export const getConversation = (userId) => API.get(`/messages/conversation/${userId}`);
export const getMyConversations = () => API.get('/messages/conversations');

// Admin
export const getAdminStats = () => API.get('/admin/stats');
export const getAdminUsers = (params) => API.get('/admin/users', { params });
export const updateAdminUser = (id, data) => API.put(`/admin/users/${id}`, data);
export const deleteAdminUser = (id) => API.delete(`/admin/users/${id}`);
export const getAdminProperties = (params) => API.get('/admin/properties', { params });
export const updateAdminProperty = (id, data) => API.put(`/admin/properties/${id}`, data);
export const deleteAdminProperty = (id) => API.delete(`/admin/properties/${id}`);

export default API;
