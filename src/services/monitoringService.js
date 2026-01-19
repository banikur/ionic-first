import { apiClient } from './apiClient';

export const monitoringService = {
  async getHealth() {
    try {
      const response = await apiClient.get('/health');
      return response.data;
    } catch (error) {
      console.error('Failed to fetch health status', error);
      throw error;
    }
  },

  async getMetrics() {
    try {
      const response = await apiClient.get('/dashboard/metrics');
      return response.data;
    } catch (error) {
      console.error('Failed to fetch metrics', error);
      // Return null or throw depending on graceful degradation strategy
      return null;
    }
  }
};
