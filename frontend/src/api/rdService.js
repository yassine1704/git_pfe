import api from './axios';

const rdService = {
    getDecisions: () => api.get('/rd/decisions').then(res => res.data),
    saveDecision: (data) => api.post('/rd/decisions', data).then(res => res.data),
    getPartnerships: () => api.get('/rd/partnerships').then(res => res.data),
    updatePartnership: (data) => api.put('/rd/partnerships', data).then(res => res.data),
    getRecruitments: () => api.get('/rd/recruitment').then(res => res.data),
    saveRecruitment: (data) => api.post('/rd/recruitment', data).then(res => res.data),
};

export default rdService;
