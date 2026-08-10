import { fetchWithAuth } from './api';

export const studentService = {
  getAll: async () => {
    return await fetchWithAuth('/students');
  },

  getById: async (id) => {
    return await fetchWithAuth(`/students/${id}`);
  },

  getPerformance: async (id) => {
    return await fetchWithAuth(`/students/${id}/performance`);
  },

  create: async (studentData) => {
    return await fetchWithAuth('/students', {
      method: 'POST',
      body: JSON.stringify(studentData)
    });
  }
};
