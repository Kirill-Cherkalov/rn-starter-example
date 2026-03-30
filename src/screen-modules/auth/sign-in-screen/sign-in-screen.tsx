import { Controller } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import {
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

import { useSignInForm } from 'src/features/authorization/use-sign-in-form';

import { styles } from './styles';

export const SignInScreen = () => {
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
};
