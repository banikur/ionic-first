import { reactive, computed } from 'vue';
import { apiClient, setAuthToken } from './apiClient';

const state = reactive({
  user: null,
  token: localStorage.getItem('auth_token') || null,
});

// Initialize token if it exists
if (state.token) {
  setAuthToken(state.token);
}

export const authService = {
  get state() {
    return state;
  },

  async login(username, password) {
    // Strict API dependency - no frontend auth logic
    const response = await apiClient.post('/auth/login', { username, password });
    
    // Expecting { token: string, user: object }
    const { token, user } = response.data;
    
    state.token = token;
    state.user = user;
    localStorage.setItem('auth_token', token);
    setAuthToken(token);
    
    return true;
  },

  logout() {
    state.token = null;
    state.user = null;
    localStorage.removeItem('auth_token');
    setAuthToken(null);
  },

  isAuthenticated: computed(() => !!state.token)
};
