import api from '../api/axios';

export const createAppointment =
    async data => {
        return await api.post(
            '/appointments',
            data
        );
    };