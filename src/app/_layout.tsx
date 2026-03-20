import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useAuthStore } from "src/entities/authorization";

import { AppProviders } from "src/providers/app-providers";
import { AuthUserContext } from "src/shared/contexts/auth-user-context";

export default function RootLayout() {
  const { token, userId } = useAuthStore();

  const isAuthorized = Boolean(token && userId);

  return (
    <AppProviders>
      <StatusBar style="auto" />
      <Stack screenOptions={{ headerShown: false }}>
        <AuthUserContext.Provider
          value={{ userId: userId ?? "", token: token ?? "" }}
        >
          <Stack.Protected guard={isAuthorized}>
            <Stack.Screen name="(tabs)" />
          </Stack.Protected>
        </AuthUserContext.Provider>

        <Stack.Protected guard={!isAuthorized}>
          <Stack.Screen name="(auth)" />
        </Stack.Protected>
      </Stack>
    </AppProviders>
  );
}
