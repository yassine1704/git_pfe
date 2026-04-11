import api from './axios';

const achatService = {
    getAllOrders: async () => {
        const response = await api.get('/achat/orders');
        return response.data.orders || [];
    },
    createOrder: async (orderData) => {
        const response = await api.post('/achat/create', orderData);
        return response.data;
    },
    confirmAchat: async (id, user, comments) => {
        const response = await api.put(`/achat/confirm/${id}`, { user, comments });
        return response.data;
    }
};

export default achatService;
