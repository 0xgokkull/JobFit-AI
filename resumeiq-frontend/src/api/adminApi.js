import axiosClient from './axiosClient';

export const adminApi = {
    // Dashboard
    getDashboardStats: () => axiosClient.get('/admin/dashboard'),

    // Jobs Management
    createJob: (jobData) => axiosClient.post('/admin/jobs', jobData),

    updateJob: (id, jobData) => axiosClient.put(`/admin/jobs/${id}`, jobData),

    deleteJob: (id) => axiosClient.delete(`/admin/jobs/${id}`),

    getJobApplications: (jobId) => axiosClient.get(`/admin/jobs/${jobId}/applications`),

    // Applicants
    getApplicants: (params) => axiosClient.get('/admin/applicants', { params }),

    getApplicantById: (id) => axiosClient.get(`/admin/applicants/${id}`),

    updateApplicationStatus: (applicationId, status) =>
        axiosClient.patch(`/admin/applications/${applicationId}`, { status }),

    // Users
    getUsers: (params) => axiosClient.get('/admin/users', { params }),

    updateUserRole: (userId, role) =>
        axiosClient.patch(`/admin/users/${userId}/role`, { role }),

    // Analytics
    getAnalytics: (params) => axiosClient.get('/admin/analytics', { params }),
};

export default adminApi;
