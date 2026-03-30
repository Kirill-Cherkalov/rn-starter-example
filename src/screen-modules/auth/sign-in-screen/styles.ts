import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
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
