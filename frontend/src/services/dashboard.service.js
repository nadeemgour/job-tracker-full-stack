import api from './api';

const getStats = async () => {
    const response = await api.get('/dashboard');
    return response.data;
};

const dashboardService = {
    getStats,
};

export default dashboardService;