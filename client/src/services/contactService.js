import api from './api';

const API_URL = '/contacts';

const contactService = {
  getContacts: async (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.account) params.append('account', filters.account);
    if (filters.assignedTo) params.append('assignedTo', filters.assignedTo);

    const queryString = params.toString();
    const url = queryString ? `${API_URL}?${queryString}` : API_URL;

    const response = await api.get(url);
    return response.data;
  },

  getContact: async (id) => {
    const response = await api.get(`${API_URL}/${id}`);
    return response.data;
  },

  createContact: async (contactData) => {
    const response = await api.post(API_URL, contactData);
    return response.data;
  },

  updateContact: async (id, contactData) => {
    const response = await api.put(`${API_URL}/${id}`, contactData);
    return response.data;
  },

  deleteContact: async (id) => {
    const response = await api.delete(`${API_URL}/${id}`);
    return response.data;
  },
};

export default contactService;

