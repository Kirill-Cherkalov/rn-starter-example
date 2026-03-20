import { Redirect, Tabs } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { useAuthStore } from 'src/entities/authorization';
import { AuthUserContext } from 'src/shared/contexts/auth-user-context';

export default function TabsLayout() {
    const { token, userId } = useAuthStore();

    const { t } = useTranslation('auth');

    if (!userId || !token) {
        /**
         * Не должно быть такого, чтобы отобразился TabsLayout, если пользователь не авторизован.
         * Но тк мы не можем прокинуть из RootLayout в TabsLayout параметры авторизации, то мы берем их из useAuthStore, где они могутбыть опциональными.
         * И поэтому, чтобы типизация не ругалась, мы делаем Redirect на страницу авторизации, в случае, который никогда не должен быть выполнен.
         */
        return <Redirect href="/(auth)" />;
    }

    return (
        <AuthUserContext.Provider value={{ userId, token }}>
            <Tabs screenOptions={{ headerShown: false }}>
                <Tabs.Screen name="assets" options={{ title: t('assets-screen.title') }} />
                <Tabs.Screen name="user-profile" options={{ title: t('user-profile-screen.title') }} />
            </Tabs>
        </AuthUserContext.Provider>
    );
}
