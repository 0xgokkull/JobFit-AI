```javascript
import axiosClient from './axiosClient';

export const resumeApi = {
    upload: (formData) =>
        axiosClient.post('/resume/upload', formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        }),

    parse: (id) => axiosClient.post(`/ resume / ${ id }/parse`),

analyze: (id, jobDescription = null) =>
    axiosClient.post(`/resume/${id}/analyze`, {
        job_description: jobDescription,
    }),

    getAll: () => axiosClient.get('/resume'),

        getById: (id) => axiosClient.get(`/resume/${id}`),

            delete: (id) => axiosClient.delete(`/resume/${id}`),

                getMatches: (id) => axiosClient.get(`/resume/${id}/matches`),

                    getReport: (id) => axiosClient.get(`/resume/${id}/report`),
};

export default resumeApi;
```
