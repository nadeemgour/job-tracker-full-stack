import api from './api';

const getAll = async (params = {}) => {
    const response = await api.get('/job-applications', { params });
    return response.data;
};

const getById = async (id) => {
    const response = await api.get(`/job-applications/${id}`);
    return response.data;
};

const create = async (applicationData) => {
    const response = await api.post('/job-applications', applicationData);
    return response.data;
};

const update = async (id, applicationData) => {
    const response = await api.put(`/job-applications/${id}`, applicationData);
    return response.data;
};

const remove = async (id) => {
    const response = await api.delete(`/job-applications/${id}`);
    return response.data;
};

const jobApplicationService = {
    getAll,
    getById,
    create,
    update,
    remove,
};

export default jobApplicationService;