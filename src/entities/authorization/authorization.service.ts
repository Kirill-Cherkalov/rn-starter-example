import { useQueryClient } from "@tanstack/react-query";

import type { SignInCredentials } from "src/shared/types/auth";

import { useSignInMutation } from "./authorization.repository";
import { useAuthStore } from "./authorization.store";

export const useSignIn = () => {
  const mutation = useSignInMutation();
  const setAuth = useAuthStore((s) => s.setAuth);

  const signIn = async (credentials: SignInCredentials) => {
    // const result = await mutation.mutateAsync(credentials);
    // setAuth({ token: result.token, userId: result.userId });
    setAuth({ token: "123", userId: "123" });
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

export { useAuthStore };

/**
 * Verifies persisted token on app start.
 * When a token exists in storage but auth status is pending, this hook
 * fires a verify request and either promotes to authorized or clears auth.
 */
// export const useBootstrapAuth = () => {
//   const { clearAuth, setAuth, status, token } = useAuthStore((s) => s);

//   return {
//     isAuthorized: status === "authorized",
//   };
// };
