import { useMutation, useQueryClient } from '@tanstack/react-query';

import { createSignInMutationOptions } from 'src/shared/query-options/create-auth-query-options';
import type { SignInCredentials } from 'src/shared/types/auth';

import { useAuthStore } from './authorization.store';

export const useSignIn = () => {
    const mutation = useMutation(createSignInMutationOptions());
    const setAuth = useAuthStore(s => s.setAuth);

    const signIn = async (credentials: SignInCredentials) => {
        mutation.mutate(credentials, {
            onSuccess: data => {
                setAuth({ token: data.token, userId: data.userId });
            },
        });
    };

    return { signIn, isLoading: mutation.isPending, error: mutation.error };
};

export const useSignOut = () => {
    const clearAuth = useAuthStore(s => s.clearAuth);
    const queryClient = useQueryClient();

    return () => {
        clearAuth();
        queryClient.clear();
    };
};

export { useAuthStore };
