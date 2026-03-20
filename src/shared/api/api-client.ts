// import { useAuthStore } from "src/entities/authorization/authorization.store";

const BASE_URL = 'https://api.example.com';

type RequestOptions = Omit<RequestInit, 'body'> & {
    body?: unknown;
    token?: string;
};

const buildRequest = (path: string, options: RequestOptions = {}): Request => {
    // const token = useAuthStore.getState().token;
    const token = options.token;

    const headers = new Headers({
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(options.headers as Record<string, string> | undefined),
    });

    return new Request(`${BASE_URL}${path}`, {
        ...options,
        headers,
        body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    });
};

const handleResponse = async <T>(response: Response): Promise<T> => {
    if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    return response.json() as Promise<T>;
};

export const apiClient = {
    get: async <T>(path: string, options?: RequestOptions): Promise<T> => {
        const response = await fetch(buildRequest(path, { ...options, method: 'GET' }));
        return handleResponse<T>(response);
    },

    post: async <T>(path: string, body: unknown, options?: RequestOptions): Promise<T> => {
        const response = await fetch(buildRequest(path, { ...options, method: 'POST', body }));
        return handleResponse<T>(response);
    },

    put: async <T>(path: string, body: unknown, options?: RequestOptions): Promise<T> => {
        const response = await fetch(buildRequest(path, { ...options, method: 'PUT', body }));
        return handleResponse<T>(response);
    },

    delete: async <T>(path: string, options?: RequestOptions): Promise<T> => {
        const response = await fetch(buildRequest(path, { ...options, method: 'DELETE' }));
        return handleResponse<T>(response);
    },
};
