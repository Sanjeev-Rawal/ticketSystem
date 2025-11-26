import apiClient from './api';

// Tickets API
export const ticketsAPI = {
  list: (filters = {}) => apiClient.get('/tickets', { params: filters }),
  get: (id) => apiClient.get(`/tickets/${id}`),
  create: (data) => apiClient.post('/tickets', data),
  update: (id, data) => apiClient.put(`/tickets/${id}`, data),
  updateStatus: (id, status) => apiClient.patch(`/tickets/${id}/status`, { status }),
  addComment: (id, comment) => apiClient.post(`/tickets/${id}/comments`, { message: comment }),
  getComments: (id) => apiClient.get(`/tickets/${id}/comments`),
  uploadAttachment: (id, file) => {
    const formData = new FormData();
    formData.append('file', file);
    return apiClient.post(`/tickets/${id}/attachments`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};

// Auth API
export const authAPI = {
  signup: (data) => apiClient.post('/auth/signup', data),
  login: (data) => apiClient.post('/auth/login', data),
  logout: () => apiClient.post('/auth/logout'),
  refreshToken: () => apiClient.post('/auth/refresh'),
};

// Categories API
export const categoriesAPI = {
  list: () => apiClient.get('/categories'),
  get: (id) => apiClient.get(`/categories/${id}`),
  create: (data) => apiClient.post('/categories', data),
};

// Admin API
export const adminAPI = {
  getDashboard: () => apiClient.get('/admin/dashboard'),
  assignTicket: (ticketId, adminId) =>
    apiClient.patch(`/admin/tickets/${ticketId}/assign`, { admin_id: adminId }),
  getAnalytics: (params) => apiClient.get('/admin/analytics', { params }),
  exportTickets: (format) => apiClient.get(`/admin/export/tickets?format=${format}`),
};

// Users API
export const usersAPI = {
  getProfile: () => apiClient.get('/users/profile'),
  updateProfile: (data) => apiClient.put('/users/profile', data),
};
