import api from '../api/axios';

export const login = async (data) => {

    const response =
        await api.post(
            '/login',
            data
        );

    return response.data;
};

export const logout = async () => {

    return await api.post(
        '/logout'
    );
};