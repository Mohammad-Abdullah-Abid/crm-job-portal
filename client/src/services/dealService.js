import api from './api';

const API_URL = '/deals';

const dealService = {
  getDeals: async (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.stage) params.append('stage', filters.stage);
    if (filters.account) params.append('account', filters.account);
    if (filters.assignedTo) params.append('assignedTo', filters.assignedTo);

    const queryString = params.toString();
    const url = queryString ? `${API_URL}?${queryString}` : API_URL;

    const response = await api.get(url);
    return response.data;
  },

  getDeal: async (id) => {
    const response = await api.get(`${API_URL}/${id}`);
    return response.data;
  },

  createDeal: async (dealData) => {
    const response = await api.post(API_URL, dealData);
    return response.data;
  },

  updateDeal: async (id, dealData) => {
    const response = await api.put(`${API_URL}/${id}`, dealData);
    return response.data;
  },

  updateDealStage: async (id, stage) => {
    const response = await api.patch(`${API_URL}/${id}/stage`, { stage });
    return response.data;
  },

  deleteDeal: async (id) => {
    const response = await api.delete(`${API_URL}/${id}`);
    return response.data;
  },
};

export default dealService;

