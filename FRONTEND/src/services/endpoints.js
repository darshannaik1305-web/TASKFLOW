/**
 * Backend API Endpoints (Relative to API_BASE_URL)
 */

export const ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
  },
  HEALTH: '/health',
  TASKS: {
    BASE: '/tasks',
    DETAIL: (id) => `/tasks/${id}`,
  },
  ADMIN: {
    USERS: '/admin/users',
    USER_DETAIL: (id) => `/admin/users/${id}`,
  },
};
