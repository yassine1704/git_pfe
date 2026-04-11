import api from './axios';

const ameliorationService = {
    addAmelioration: async (data) => {
        try {
            const response = await api.post('/amelioration/add', data);
            return response.data;
        } catch (error) {
            throw error.response?.data || { error: 'Error saving improvement' };
        }
    },
    getAllAmeliorations: async () => {
        try {
            const response = await api.get('/amelioration/all');
            return response.data;
        } catch (error) {
            throw error.response?.data || { error: 'Error fetching improvements' };
        }
    }
};

export default ameliorationService;
