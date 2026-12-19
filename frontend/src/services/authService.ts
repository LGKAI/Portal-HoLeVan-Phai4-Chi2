import api from './api';
import { User } from '../types';
import { useAuthStore } from '../store/authStore';

export const authService = {
  login: async (phone: string, password: string): Promise<{ user: User; token: string }> => {
    const response = await api.post('/auth/login', { phone, password });
    return response.data.data;
  },

  register: async (data: { full_name: string; phone: string; password: string }): Promise<{ user: User; token: string }> => {
    const response = await api.post('/auth/register', data);
    return response.data.data;
  },

  getMe: async (): Promise<User> => {
    const response = await api.get('/auth/me');
    const user: User = response.data.data;
    const refreshedToken: string | undefined = response.data.token;
    if (refreshedToken && user) {
      useAuthStore.getState().setAuth(user, refreshedToken);
    }
    return user;
  },

  upgradeRole: async (score: number): Promise<{ user: User; token: string }> => {
    const response = await api.post('/auth/upgrade-role', { score });
    return response.data.data;
  },
};
