import axios, { AxiosError, AxiosInstance } from 'axios';

// const API_URL = process.env.NEXT_PUBLIC_API_URL;

// if (!API_URL) {
//     throw new Error('NEXT_PUBLIC_API_URL environment variable is not defined');
// }

const api: AxiosInstance = axios.create({
    baseURL: '/api/v1/',
    timeout: 60 * 1000, // 60 seconds
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
    },
});

api.interceptors.request.use(
    async (config) => {
        try {
            //   const session = await getSession();
            //   if (session?.user?.token) {
            //     config.headers.Authorization = `Bearer ${session?.user?.token}`;
            //   }
            // Get CSRF token from meta tag or cookie
            const csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
            if (csrfToken) {
                config.headers['X-CSRF-TOKEN'] = csrfToken;
            }

            // Laravel Sanctum uses cookies for SPA authentication
            // No need to manually set Authorization header for cookie-based auth
            // The cookies will be automatically included with requests
            config.withCredentials = true;
        } catch (error) {
            console.error('Auth interceptor error:', error);
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    },
);

api.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
        if (!error.response?.data) return Promise.reject(error);

        if (error.response?.data) {
            const errorData = error.response;

            switch (errorData.status) {
                case 401:
                    // TODO: Handle 401 error
                    break;
                case 403:
                    // TODO: Handle 403 error
                    break;
                default:
                    // TODO: Handle other errors
                    break;
            }
        }

        return Promise.reject(error);
    },
);

export default api;
