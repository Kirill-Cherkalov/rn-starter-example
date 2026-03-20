import { create } from "zustand";
import { createJSONStorage, devtools, persist } from "zustand/middleware";

import type { AuthData } from "src/shared/types/auth";

import { deleteItemAsync, getItem, setItem } from "expo-secure-store";

type AuthActions = {
  setAuth: (data: { token: string; userId: string }) => void;
  clearAuth: () => void;
};

type AuthStore = AuthData.AuthState & AuthActions;

const initialState: AuthData.AuthState = {
  status: "pending",
  token: null,
  userId: null,
};

export const useAuthStore = create<AuthStore>()(
  devtools(
    persist(
      (set) => ({
        ...initialState,
        setAuth: ({ token, userId }) =>
          set({ status: "authorized", token, userId }, false, "setAuth"),
        clearAuth: () =>
          set(
            { status: "non-authorized", token: null, userId: null },
            false,
            "clearAuth",
          ),
      }),
      {
        name: "auth-storage",
        storage: createJSONStorage(() => ({
          getItem: getItem,
          setItem: setItem,
          removeItem: deleteItemAsync,
        })),
      },
    ),
    { enabled: true, name: "auth-storage" },
  ),
);
