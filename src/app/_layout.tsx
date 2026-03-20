import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { useAuthStore } from 'src/entities/authorization';
import { AppProviders } from 'src/providers/app-providers';
import 'src/shared/services/i18n';

export default function RootLayout() {
    const { token, userId } = useAuthStore();

    const isAuthorized = Boolean(token && userId);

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
