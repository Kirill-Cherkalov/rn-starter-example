import type { MutationOptions } from '@tanstack/react-query';
import { queryOptions } from '@tanstack/react-query';

import type { AuthData, SignInCredentials } from 'src/shared/types/auth';

export const authKeys = {
    all: ['auth'] as const,
    session: () => [...authKeys.all, 'session'] as const,
};

let serverStore = {
    token: 'server-token',
    userId: 'server-user-id',
};

export const createVerifyTokenQueryOptions = (token: string | null) =>
    queryOptions({
        queryKey: authKeys.session(),
        // queryFn: () => apiClient.get<AuthData.AuthorizedData>("/auth/verify"),
        queryFn: () => Promise.resolve({ token: serverStore.token, userId: serverStore.userId }),
        enabled: !!token,
        retry: 1,
        staleTime: 5 * 60 * 1000,
    });

export const createSignInMutationOptions = (): MutationOptions<AuthData.AuthorizedData, Error, SignInCredentials> => ({
    // mutationFn: (credentials) =>
    //   apiClient.post<AuthData.AuthorizedData>("/auth/sign-in", credentials),
    mutationFn: credentials => Promise.resolve({ token: serverStore.token, userId: serverStore.userId }),
});
