// API Constants
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
    LOGOUT: '/api/auth/logout'
  },
  POSTS: {
    GET_ALL: '/api/posts',
    CREATE: '/api/posts',
    UPDATE: (id) => `/api/posts/${id}`,
    DELETE: (id) => `/api/posts/${id}`
  },
  USERS: {
    PROFILE: (id) => `/api/users/${id}`,
    UPDATE: (id) => `/api/users/${id}`,
    FOLLOW: (id) => `/api/users/${id}/follow`,
    UNFOLLOW: (id) => `/api/users/${id}/unfollow`
  }
};

// UI Constants
export const ITEMS_PER_PAGE = 10;
export const TOAST_DURATION = 3000;

// Status Messages
export const MESSAGES = {
  SUCCESS: 'Operation successful!',
  ERROR: 'Something went wrong!',
  LOADING: 'Loading...',
  LOGIN_SUCCESS: 'Logged in successfully!',
  REGISTER_SUCCESS: 'Account created successfully!',
  LOGOUT_SUCCESS: 'Logged out successfully!'
};

// HTTP Status Codes
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  SERVER_ERROR: 500
};
