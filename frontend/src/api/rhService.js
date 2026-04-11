import api from './axios';

const rhService = {
    getInvestments: () => api.get('/rh/investments'),
    updateInvestment: (data) => api.post('/rh/investments', data),
    getDecisions: () => api.get('/rh/decisions'),
    saveDecision: (data) => api.post('/rh/decisions', data),
    getRHStats: () => api.get('/rh/stats'),
};

export default rhService;
