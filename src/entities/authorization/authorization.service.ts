import { useQueryClient } from "@tanstack/react-query";

import type { SignInCredentials } from "src/shared/types/auth";

import {
  useSignInMutation
} from "./authorization.repository";
import { useAuthStore } from "./authorization.store";

export const useSignIn = () => {
  const mutation = useSignInMutation();
  const setAuth = useAuthStore((s) => s.setAuth);

  const signIn = async (credentials: SignInCredentials) => {
    const result = await mutation.mutateAsync(credentials);
    setAuth({ token: result.token, userId: result.userId });
  };

  return { signIn, isLoading: mutation.isPending, error: mutation.error };
};

export const useSignOut = () => {
  const clearAuth = useAuthStore((s) => s.clearAuth);
  const queryClient = useQueryClient();

  return () => {
    clearAuth();
    queryClient.clear();
  };
};

/**
 * Verifies persisted token on app start.
 * When a token exists in storage but auth status is pending, this hook
 * fires a verify request and either promotes to authorized or clears auth.
 */
export const useBootstrapAuth = () => {
  const { clearAuth, setAuth, status, token } = useAuthStore((s) => s);

  // const { data, isError, isSuccess } = useVerifyTokenQuery(
  //   status === "pending" ? token : null,
  // );

  // useEffect(() => {
  //   if (isSuccess && data) {
  //     setAuth({ token: data.token, userId: data.userId });
  //   }
  // }, [isSuccess, data, setAuth]);

  // useEffect(() => {
  //   if (isError) {
  //     clearAuth();
  //   }
  // }, [isError, clearAuth]);

  return {
    isAuthorized: status === "authorized",
  };
};
