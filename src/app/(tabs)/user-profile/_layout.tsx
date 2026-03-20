import { Stack } from 'expo-router';
import { useTranslation } from 'react-i18next';

export default function UserProfileLayout() {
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
            <Stack.Screen name="index" options={{ title: t('user-profile-screen.title') }} />
        </Stack>
    );
}
