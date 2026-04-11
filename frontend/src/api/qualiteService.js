import api from './axios';

const qualiteService = {
    getPendingQualite: async () => {
        try {
            const response = await api.get('/qualite/pending');
            return response.data.orders || [];
        } catch (error) {
            throw error.response?.data || { error: 'Error fetching pending quality checks' };
        }
    },
    validateQualite: async (id, user, comments) => {
        try {
            const response = await api.put(`/qualite/validate/${id}`, { user, comments });
            return response.data;
        } catch (error) {
            throw error.response?.data || { error: 'Error during quality validation' };
        }
    },
    rejectQualite: async (id, user, comments) => {
        try {
            const response = await api.put(`/qualite/reject/${id}`, { user, comments });
            return response.data;
        } catch (error) {
            throw error.response?.data || { error: 'Error during quality rejection' };
        }
    }
};

export default qualiteService;
