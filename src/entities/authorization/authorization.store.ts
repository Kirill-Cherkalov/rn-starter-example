import { devtools as devtoolsExpo } from '@csark0812/zustand-expo-devtools';
import { deleteItemAsync, getItem, setItem } from 'expo-secure-store';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { AuthData } from 'src/shared/types/auth';

type AuthActions = {
    setAuth: (data: { token: string; userId: string }) => void;
    clearAuth: () => void;
};

type AuthStore = AuthData.AuthState & AuthActions;

const initialState: AuthData.AuthState = {
    status: 'pending',
    token: null,
    userId: null,
};

export const useAuthStore = create<AuthStore>()(
    devtoolsExpo(
        persist(
            set => ({
                ...initialState,
                setAuth: ({ token, userId }) => set({ status: 'authorized', token, userId }),
                clearAuth: () => set({ status: 'non-authorized', token: null, userId: null }),
            }),
            {
                name: 'auth-storage',
                storage: createJSONStorage(() => ({
                    getItem: getItem,
                    setItem: setItem,
                    removeItem: deleteItemAsync,
                })),
            },
        ),
        { enabled: true, name: 'auth-storage' },
    ),
);
