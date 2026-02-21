import api from './api';

const API_URL = '/leads';

const leadService = {
  getLeads: async (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.status) params.append('status', filters.status);
    if (filters.assignedTo) params.append('assignedTo', filters.assignedTo);

    const queryString = params.toString();
    const url = queryString ? `${API_URL}?${queryString}` : API_URL;

    const response = await api.get(url);
    return response.data;
  },

  getLead: async (id) => {
    const response = await api.get(`${API_URL}/${id}`);
    return response.data;
  },

  createLead: async (leadData) => {
    const response = await api.post(API_URL, leadData);
    return response.data;
  },

  updateLead: async (id, leadData) => {
    const response = await api.put(`${API_URL}/${id}`, leadData);
    return response.data;
  },

  deleteLead: async (id) => {
    const response = await api.delete(`${API_URL}/${id}`);
    return response.data;
  },

  getLeadStats: async () => {
    const response = await api.get(`${API_URL}/stats`);
    return response.data;
  },

  convertLead: async (id, conversionData) => {
    const response = await api.post(`${API_URL}/${id}/convert`, conversionData);
    return response.data;
  },
};

export default leadService;

