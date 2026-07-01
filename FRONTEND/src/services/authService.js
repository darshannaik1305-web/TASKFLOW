import axiosClient from './axiosClient';
import { ENDPOINTS } from './endpoints';

const authService = {
  login: async (credentials) => {
    // credentials: { email, password }
    const response = await axiosClient.post(ENDPOINTS.AUTH.LOGIN, credentials);
    return response.data;
  },

  register: async (userData) => {
    // userData: { name, email, password }
    const response = await axiosClient.post(ENDPOINTS.AUTH.REGISTER, userData);
    return response.data;
  },
};

export default authService;
