import api from './axios';

export const ticketApi = {
  getTickets: (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.status) params.append('status', filters.status);
    if (filters.priority) params.append('priority', filters.priority);
    if (filters.breached) params.append('breached', filters.breached);
    
    return api.get(`/tickets?${params.toString()}`);
  },

  getStats: () => {
    return api.get('/tickets/stats');
  },

  createTicket: (data) => {
    return api.post('/tickets', data);
  },

  updateTicket: (id, data) => {
    return api.patch(`/tickets/${id}`, data);
  },

  deleteTicket: (id) => {
    return api.delete(`/tickets/${id}`);
  }
};
