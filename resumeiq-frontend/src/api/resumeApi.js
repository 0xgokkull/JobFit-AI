import axiosClient from './axiosClient';

export const resumeApi = {
    uploadResume: (formData) =>
        axiosClient.post('/resume/upload', formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        }),

    getResumes: () => axiosClient.get('/resume'),

    getResumeById: (id) => axiosClient.get(`/resume/${id}`),

    deleteResume: (id) => axiosClient.delete(`/resume/${id}`),

    analyzeResume: (id) => axiosClient.post(`/resume/${id}/analyze`),

    getResumeScore: (id) => axiosClient.get(`/resume/${id}/score`),

    getResumeMatches: (id) => axiosClient.get(`/resume/${id}/matches`),

    downloadReport: (id, format = 'pdf') =>
        axiosClient.get(`/resume/${id}/report`, {
            params: { format },
            responseType: 'blob',
        }),
};

export default resumeApi;
