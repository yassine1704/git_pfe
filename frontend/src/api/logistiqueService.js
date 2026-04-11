import api from './axios';

const logistiqueService = {
    getPendingLogistique: async () => {
        const response = await api.get('/logistique/pending');
        return response.data.orders || [];
    },
    confirmReception: async (id, user, comments) => {
        const response = await api.put(`/logistique/confirm/${id}`, { user, comments });
        return response.data;
    }
};

export default logistiqueService;
