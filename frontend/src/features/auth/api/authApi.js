import client from '../../../lib/apiClient';

/** @param {import('../types').RegistrationData} userData @returns {Promise<import('../types').AuthUser>} */
const register = async (userData) => {
    const response = await client.post('/auth/register', userData);
    return response.data;
};

/** @param {import('../types').LoginCredentials} userData @returns {Promise<import('../types').AuthUser>} */
const login = async (userData) => {
    const response = await client.post('/auth/login', userData);
    return response.data;
};

const logout = async () => {
    await client.post('/auth/logout');
};

export default { register, login, logout };
