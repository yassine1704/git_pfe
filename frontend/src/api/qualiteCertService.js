import api from './axios';

const qualiteCertService = {
    addDecision: async (decisionData) => {
        try {
            const response = await api.post('/qualite-cert/add', decisionData);
            return response.data;
        } catch (error) {
            throw error.response?.data || { error: 'Error saving certification decision' };
        }
    },
    getAllDecisions: async () => {
        try {
            const response = await api.get('/qualite-cert/all');
            return response.data;
        } catch (error) {
            throw error.response?.data || { error: 'Error fetching certifications' };
        }
    }
};

export default qualiteCertService;
