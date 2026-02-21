import api, { tokenStorage } from './api';

const authService = {
  setToken: (accessToken, refreshToken) => {
    tokenStorage.setAccessToken(accessToken);
    if (refreshToken) {
      tokenStorage.setRefreshToken(refreshToken);
    }
  },

  clearTokens: () => {
    tokenStorage.setAccessToken(null);
    tokenStorage.setRefreshToken(null);
  },

  register: async (name, email, password) => {
    try {
      const response = await api.post('/auth/register', {
        name,
        email,
        password,
      });

      if (response.data.accessToken && response.data.refreshToken) {
        authService.setToken(response.data.accessToken, response.data.refreshToken);
      }

      return {
        user: {
          _id: response.data._id,
          name: response.data.name,
          email: response.data.email,
          role: response.data.role,
        },
        accessToken: response.data.accessToken,
        refreshToken: response.data.refreshToken,
      };
    } catch (error) {
      console.error('Registration error:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Registration failed. Please check your connection.';
      throw new Error(errorMessage);
    }
  },

  login: async (email, password) => {
    try {
      const response = await api.post('/auth/login', {
        email,
        password,
      });

      if (response.data.accessToken && response.data.refreshToken) {
        authService.setToken(response.data.accessToken, response.data.refreshToken);
      }

      return {
        user: {
          _id: response.data._id,
          name: response.data.name,
          email: response.data.email,
          role: response.data.role,
        },
        accessToken: response.data.accessToken,
        refreshToken: response.data.refreshToken,
      };
    } catch (error) {
      console.error('Login error:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Login failed. Please check your connection.';
      throw new Error(errorMessage);
    }
  },

  getMe: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },

  refreshAccessToken: async () => {
    const refreshToken = tokenStorage.getRefreshToken();
    if (!refreshToken) {
      throw new Error('No refresh token available');
    }

    const response = await api.post('/auth/refresh', {
      refreshToken,
    });

    if (response.data.accessToken) {
      tokenStorage.setAccessToken(response.data.accessToken);
    }

    return response.data.accessToken;
  },

  logout: async () => {
    const refreshToken = tokenStorage.getRefreshToken();
    if (refreshToken) {
      try {
        await api.post('/auth/logout', { refreshToken });
      } catch (error) {
        console.error('Logout error:', error);
      }
    }
    authService.clearTokens();
  },

  logoutAll: async () => {
    try {
      await api.post('/auth/logout-all');
    } catch (error) {
      console.error('Logout all error:', error);
    }
    authService.clearTokens();
  },
};

export default authService;

