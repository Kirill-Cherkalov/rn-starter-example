import { Stack } from 'expo-router';
import { useTranslation } from 'react-i18next';

export default function AssetsLayout() {
    const { t } = useTranslation('auth');

    return (
        <Stack
            screenOptions={{
                headerStyle: {
                    backgroundColor: 'black',
                },
                headerTintColor: 'white',
                headerTitleStyle: {
                    color: 'white',
                },
            }}
        >
            <Stack.Screen name="index" options={{ title: t('assets-screen.title') }} />
            <Stack.Screen name="[id]" options={{ title: t('asset-details-screen.title') }} />
        </Stack>
    );
}
