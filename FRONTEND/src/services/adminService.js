import axiosClient from './axiosClient';
import { ENDPOINTS } from './endpoints';

const adminService = {
  getUsers: async (params = {}) => {
    const response = await axiosClient.get(ENDPOINTS.ADMIN.USERS, { params });
    return response.data;
  },

  getUser: async (id) => {
    const response = await axiosClient.get(ENDPOINTS.ADMIN.USER_DETAIL(id));
    return response.data;
  },

  deleteUser: async (id) => {
    const response = await axiosClient.delete(ENDPOINTS.ADMIN.USER_DETAIL(id));
    return response.data;
  },
};

export default adminService;
