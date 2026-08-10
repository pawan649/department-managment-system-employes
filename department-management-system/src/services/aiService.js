import { fetchWithAuth } from './api';

export const aiService = {
  queryAi: async (prompt, context = 'general') => {
    return await fetchWithAuth('/ai/query', {
      method: 'POST',
      body: JSON.stringify({ prompt, context }),
    });
  }
};
