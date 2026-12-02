import axios from 'axios';

const backendUrl = (import.meta.env.VITE_API_URL ?? '').replace(/\/+$/, '');
const client = axios.create({ baseURL: `${backendUrl}/api` });

export function createAuthenticatedClient(getToken) {
    const authenticatedClient = client.create();

    authenticatedClient.interceptors.request.use((config) => {
        const token = getToken();
        if (token) {
            config.headers.set('Authorization', `Bearer ${token}`);
        }
        return config;
    });

    return authenticatedClient;
}

export default client;
