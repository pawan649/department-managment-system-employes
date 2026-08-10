import { fetchWithAuth } from './api';

export const employeeService = {
  getAll: async () => {
    return await fetchWithAuth('/employees');
  },

  getById: async (id) => {
    return await fetchWithAuth(`/employees/${id}`);
  },

  create: async (empData) => {
    return await fetchWithAuth('/employees', {
      method: 'POST',
      body: JSON.stringify(empData),
    });
  },

  update: async (id, empData) => {
    return await fetchWithAuth(`/employees/${id}`, {
      method: 'PUT',
      body: JSON.stringify(empData),
    });
  },

  delete: async (id) => {
    return await fetchWithAuth(`/employees/${id}`, { method: 'DELETE' });
  },
};
