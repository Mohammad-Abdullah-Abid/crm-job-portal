import api from './api';

const API_URL = '/activities';

const activityService = {
  getActivities: async (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.lead) params.append('lead', filters.lead);
    if (filters.contact) params.append('contact', filters.contact);
    if (filters.deal) params.append('deal', filters.deal);
    if (filters.type) params.append('type', filters.type);
    if (filters.assignedTo) params.append('assignedTo', filters.assignedTo);

    const queryString = params.toString();
    const url = queryString ? `${API_URL}?${queryString}` : API_URL;

    const response = await api.get(url);
    return response.data;
  },

  getActivity: async (id) => {
    const response = await api.get(`${API_URL}/${id}`);
    return response.data;
  },

  createActivity: async (activityData) => {
    const response = await api.post(API_URL, activityData);
    return response.data;
  },

  updateActivity: async (id, activityData) => {
    const response = await api.put(`${API_URL}/${id}`, activityData);
    return response.data;
  },

  deleteActivity: async (id) => {
    const response = await api.delete(`${API_URL}/${id}`);
    return response.data;
  },
};

export default activityService;

