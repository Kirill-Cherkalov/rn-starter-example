import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 0,
            gcTime: 5 * 60 * 1000,
            retry: 2,
            retryDelay: 1000,
        },
        mutations: {
            retry: 0,
        },
    },
});
