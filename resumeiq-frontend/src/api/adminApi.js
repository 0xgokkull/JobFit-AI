import axiosClient from './axiosClient';

export const adminApi = {
    // Dashboard
    createJob: (data) => axiosClient.post('/admin/jobs', data),
    updateJob: (id, data) => axiosClient.put(`/admin/jobs/${id}`, data),
    deleteJob: (id) => axiosClient.delete(`/admin/jobs/${id}`),

    getJobApplicants: (jobId) => axiosClient.get(`/admin/jobs/${jobId}/applicants`),

    // Placeholders for dashboard stats if not implemented yet
    getDashboardStats: () => Promise.resolve({ data: { totalJobs: 0, totalUsers: 0 } }),
};

export default adminApi;
