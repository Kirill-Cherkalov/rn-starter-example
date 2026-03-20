import { Controller } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import {
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

import { useSignInForm } from 'src/features/authorization/use-sign-in-form';

export default function SignInScreen() {
    const { handleSubmit, control, errors, isLoading } = useSignInForm();
    const { t } = useTranslation('nonAuth');

    return (
        <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
            <View style={styles.inner}>
                <Text style={styles.title}>{t('sign-in-screen.title')}</Text>

                <Controller
                    control={control}
                    render={({ field: { onChange, onBlur, value } }) => (
                        <TextInput
                            style={styles.input}
                            placeholder={t('sign-in-screen.email')}
                            placeholderTextColor="#888"
                            value={value}
                            onChangeText={value => onChange(value)}
                            autoCapitalize="none"
                            keyboardType="email-address"
                            editable={!isLoading}
                            onBlur={onBlur}
                        />
                    )}
                    name="email"
                    rules={{ required: true }}
                />
                {errors.email ? <Text style={styles.error}>{errors.email.message}</Text> : null}
                <Controller
                    control={control}
                    render={({ field: { onChange, onBlur, value } }) => (
                        <TextInput
                            style={styles.input}
                            placeholder={t('sign-in-screen.password')}
                            placeholderTextColor="#888"
                            value={value}
                            onChangeText={value => onChange(value)}
                            autoCapitalize="none"
                            secureTextEntry
                            editable={!isLoading}
                            onBlur={onBlur}
                        />
                    )}
                    name="password"
                    rules={{ required: true }}
                />

                <TouchableOpacity
                    style={[styles.button, isLoading && styles.buttonDisabled]}
                    onPress={handleSubmit}
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <ActivityIndicator color="#fff" />
                    ) : (
                        <Text style={styles.buttonText}>{t('sign-in-screen.title')}</Text>
                    )}
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0d0d0d',
    },
    inner: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 24,
        gap: 16,
    },
    title: {
        fontSize: 32,
        fontWeight: '700',
        color: '#fff',
        marginBottom: 8,
    },
    input: {
        height: 52,
        borderRadius: 12,
        backgroundColor: '#1a1a1a',
        paddingHorizontal: 16,
        color: '#fff',
        fontSize: 16,
        borderWidth: 1,
        borderColor: '#2a2a2a',
    },
    button: {
        height: 52,
        borderRadius: 12,
        backgroundColor: '#3b82f6',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 8,
    },
    buttonDisabled: {
        opacity: 0.6,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    error: {
        color: '#ef4444',
        fontSize: 14,
        textAlign: 'center',
    },
});
