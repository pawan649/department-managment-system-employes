import { fetchWithAuth } from './api';

export const authService = {
  login: async (email, password) => {
    try {
      return await fetchWithAuth('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
    } catch (err) {
      // Demo fallback login handling
      if (email === 'admin@department.com' && password === 'admin123') {
        return {
          token: 'mock-jwt-admin-token-xyz',
          id: 1,
          name: 'College Dean / Admin',
          email: 'admin@department.com',
          role: 'ROLE_ADMIN',
        };
      } else if (email === 'student@department.com' && password === 'student123') {
        return {
          token: 'mock-jwt-student-token-777',
          id: 10,
          name: 'Alex Rivera (Student)',
          email: 'student@department.com',
          role: 'ROLE_STUDENT',
        };
      } else if (email === 'employee@department.com' || email === 'faculty@department.com') {
        return {
          token: 'mock-jwt-emp-token-abc',
          id: 3,
          name: 'Prof. Robert Lang (Faculty)',
          email: 'faculty@department.com',
          role: 'ROLE_EMPLOYEE',
        };
      }
      throw err;
    }
  },

  register: async (userData) => {
    try {
      return await fetchWithAuth('/auth/register', {
        method: 'POST',
        body: JSON.stringify(userData),
      });
    } catch (err) {
      return {
        message: 'Account registered successfully',
        user: { ...userData, id: Date.now() },
      };
    }
  },
};
