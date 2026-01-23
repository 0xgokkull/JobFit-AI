import axiosClient from './axiosClient';

export const jobsApi = {
    getAll: (params) => axiosClient.get('/jobs', { params }),
    getById: (id) => axiosClient.get(`/jobs/${id}`),
    search: (query) => axiosClient.get('/jobs', { params: { search: query } }),

    apply: (jobId, resumeId) => axiosClient.post(`/jobs/${jobId}/apply`, { resume_id: resumeId }),

    // Placeholder methods if you plan to implement user-specific lists later
    getApplications: () => Promise.resolve({ data: [] }),
};

export default jobsApi;
