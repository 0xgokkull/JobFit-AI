import axiosClient from './axiosClient';

export const authApi = {
    login: (credentials) => axiosClient.post('/auth/login', credentials),

    signup: (userData) => axiosClient.post('/auth/signup', userData),

    logout: () => axiosClient.post('/auth/logout'),

    getCurrentUser: () => axiosClient.get('/auth/me'),

    forgotPassword: (email) => axiosClient.post('/auth/forgot-password', { email }),

    resetPassword: (token, password) =>
        axiosClient.post('/auth/reset-password', { token, password }),

    verifyEmail: (token) => axiosClient.post('/auth/verify-email', { token }),

    refreshToken: () => axiosClient.post('/auth/refresh-token'),
};

export default authApi;
