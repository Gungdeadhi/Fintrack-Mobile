import apiClient from '../../../services/apiClient';
import tokenStorage from '../../../services/tokenStorage';

const authService = {
    // Exchange authorization code for tokens
    async exchangeToken(code, redirectUri) {
        const response = await apiClient.post('/api/auth/token', {
            code,
            redirectUri,
        });

        const { accessToken, refreshToken, user } = response.data.data;
        await tokenStorage.saveTokens(accessToken, refreshToken);

        return user;
    },

    // Get user profile
    async getCurrentUser() {
        const response = await apiClient.get('/api/auth/me');
        return response.data.data;
    },

    // Update access token
    async refreshToken() {
        const refreshToken = await tokenStorage.getRefreshToken();
        if (!refreshToken) {
            throw new Error('No refresh token available');
        }

        const response = await apiClient.post('/api/auth/refresh', {
            refreshToken,
        });

        const { accessToken, refreshToken: newRefreshToken, user } = response.data.data;
        await tokenStorage.saveTokens(accessToken, newRefreshToken);

        return user;
    },

    // Logout
    async logout() {
        try {
            const refreshToken = await tokenStorage.getRefreshToken();

            if (refreshToken) {
                await apiClient.post('/api/auth/logout', {
                    refreshToken,
                });
            }
        } finally {
            await tokenStorage.clearTokens();
        }
    },
};

export default authService;