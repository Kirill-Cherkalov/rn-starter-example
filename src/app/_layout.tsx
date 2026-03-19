import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useBootstrapAuth } from "src/entities/authorization";

import { AppProviders } from "src/providers/app-providers";

export default function RootLayout() {
  const { isAuthorized } = useBootstrapAuth();

  console.log("AppLayout", { isAuthorized });

  return (
    <AppProviders>
      <StatusBar style="auto" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Protected guard={isAuthorized}>
          <Stack.Screen name="(tabs)" />
        </Stack.Protected>
        <Stack.Protected guard={!isAuthorized}>
          <Stack.Screen name="(auth)" />
        </Stack.Protected>
      </Stack>
    </AppProviders>
  );
}
