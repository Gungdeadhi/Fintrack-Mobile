import axios from 'axios';
import API_BASE_URL from '../constants/apiConfig';
import tokenStorage from './tokenStorage';

console.log('API BASE URL:', API_BASE_URL);

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

// Add an access token to each request
apiClient.interceptors.request.use(
    async (config) => {
        const accessToken = await tokenStorage.getAccessToken();

        if (accessToken) {
            config.headers.Authorization = `Bearer ${accessToken}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

export default apiClient;