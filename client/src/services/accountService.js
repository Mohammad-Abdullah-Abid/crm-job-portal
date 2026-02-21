import api from './api';

const API_URL = '/accounts';

const accountService = {
  getAccounts: async (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.assignedTo) params.append('assignedTo', filters.assignedTo);

    const queryString = params.toString();
    const url = queryString ? `${API_URL}?${queryString}` : API_URL;

    const response = await api.get(url);
    return response.data;
  },

  getAccount: async (id) => {
    const response = await api.get(`${API_URL}/${id}`);
    return response.data;
  },

  createAccount: async (accountData) => {
    const response = await api.post(API_URL, accountData);
    return response.data;
  },

  updateAccount: async (id, accountData) => {
    const response = await api.put(`${API_URL}/${id}`, accountData);
    return response.data;
  },

  deleteAccount: async (id) => {
    const response = await api.delete(`${API_URL}/${id}`);
    return response.data;
  },
};

export default accountService;

