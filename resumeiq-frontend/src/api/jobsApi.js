import axiosClient from './axiosClient';

export const jobsApi = {
    getJobs: (params) => axiosClient.get('/jobs', { params }),

    getJobById: (id) => axiosClient.get(`/jobs/${id}`),

    searchJobs: (query) => axiosClient.get('/jobs/search', { params: { q: query } }),

    getJobsByCategory: (category) => axiosClient.get(`/jobs/category/${category}`),

    applyToJob: (jobId, applicationData) =>
        axiosClient.post(`/jobs/${jobId}/apply`, applicationData),

    getApplications: () => axiosClient.get('/applications'),

    getApplicationById: (id) => axiosClient.get(`/applications/${id}`),

    withdrawApplication: (id) => axiosClient.delete(`/applications/${id}`),

    getSavedJobs: () => axiosClient.get('/jobs/saved'),

    saveJob: (jobId) => axiosClient.post(`/jobs/${jobId}/save`),

    unsaveJob: (jobId) => axiosClient.delete(`/jobs/${jobId}/save`),
};

export default jobsApi;
