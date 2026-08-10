import { fetchWithAuth } from './api';

export const departmentService = {
  getAll: async () => {
    return await fetchWithAuth('/departments');
  },

  create: async (deptData) => {
    return await fetchWithAuth('/departments', {
      method: 'POST',
      body: JSON.stringify(deptData),
    });
  },

  update: async (id, deptData) => {
    return await fetchWithAuth(`/departments/${id}`, {
      method: 'PUT',
      body: JSON.stringify(deptData),
    });
  },

  delete: async (id) => {
    return await fetchWithAuth(`/departments/${id}`, { method: 'DELETE' });
  },
};
