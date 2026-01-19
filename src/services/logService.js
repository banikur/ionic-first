import { apiClient } from './apiClient';

export const logService = {
  async getLogs(params = {}) {
    try {
      // params support: page, limit, status_code, endpoint, date_from, date_to
      const response = await apiClient.get('/logs', { params });
      return response.data;
    } catch (error) {
      console.error('Failed to fetch logs', error);
      throw error;
    }
  }
};
