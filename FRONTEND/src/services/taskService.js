import axiosClient from './axiosClient';
import { ENDPOINTS } from './endpoints';

const taskService = {
  getTasks: async (params) => {
    // Spring Boot pageable params mapping:
    // status, priority, search, page, size, sort
    const response = await axiosClient.get(ENDPOINTS.TASKS.BASE, { params });
    return response.data;
  },

  getTask: async (id) => {
    const response = await axiosClient.get(ENDPOINTS.TASKS.DETAIL(id));
    return response.data;
  },

  createTask: async (taskData) => {
    const response = await axiosClient.post(ENDPOINTS.TASKS.BASE, taskData);
    return response.data;
  },

  updateTask: async (id, taskData) => {
    const response = await axiosClient.put(ENDPOINTS.TASKS.DETAIL(id), taskData);
    return response.data;
  },

  deleteTask: async (id) => {
    const response = await axiosClient.delete(ENDPOINTS.TASKS.DETAIL(id));
    return response.data;
  },
};

export default taskService;
