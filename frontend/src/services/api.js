import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

export const getRecords = async (params) => {
  const response = await api.get('/records', { params });
  return response.data;
};

export const getRecordById = async (id) => {
  const response = await api.get(`/records/${id}`);
  return response.data;
};

export const createRecord = async (data) => {
  const response = await api.post('/records', data);
  return response.data;
};

export const updateRecord = async (id, data) => {
  const response = await api.put(`/records/${id}`, data);
  return response.data;
};

export const deleteRecord = async (id) => {
  const response = await api.delete(`/records/${id}`);
  return response.data;
};

export const getAnalytics = async () => {
  const response = await api.get('/dashboard/analytics');
  return response.data;
};

export default api;
