import { create } from 'zustand';
import { ticketApi } from '../api/ticket.api.js';

export const useTicketStore = create((set, get) => ({
  tickets: [],
  stats: null,
  loading: false,
  error: null,
  filters: {
    status: '',
    priority: '',
    breached: ''
  },

  setFilters: (newFilters) => {
    set({ filters: { ...get().filters, ...newFilters } });
    get().fetchTickets();
  },

  fetchTickets: async () => {
    set({ loading: true, error: null });
    try {
      const response = await ticketApi.getTickets(get().filters);
      set({ tickets: response.data });
      get().fetchStats();
    } catch (err) {
      set({ error: err.message || 'Failed to fetch tickets', loading: false });
    } finally {
      set({ loading: false });
    }
  },

  fetchStats: async () => {
    try {
      const response = await ticketApi.getStats();
      set({ stats: response.data });
    } catch (err) {
      console.error('Failed to fetch stats:', err);
    }
  },

  addTicket: async (ticketData) => {
    try {
      const response = await ticketApi.createTicket(ticketData);
      set((state) => ({ tickets: [response.data, ...state.tickets] }));
      get().fetchStats();
      return true;
    } catch (err) {
      set({ error: err.message || 'Failed to create ticket' });
      return false;
    }
  },

  updateTicketStatus: async (ticketId, newStatus) => {
    const originalTickets = get().tickets;
    
    // Optimistic update
    set((state) => ({
      tickets: state.tickets.map(t => 
        t._id === ticketId ? { ...t, status: newStatus } : t
      )
    }));

    try {
      await ticketApi.updateTicket(ticketId, { status: newStatus });
      get().fetchStats();
    } catch (err) {
      // Revert on error
      set({ 
        tickets: originalTickets,
        error: err.message || 'Failed to update ticket status'
      });
      throw err;
    }
  },
  
  clearError: () => set({ error: null })
}));
