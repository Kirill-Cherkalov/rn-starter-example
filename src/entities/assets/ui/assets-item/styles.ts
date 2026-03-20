import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0d0d0d',
    },
    centered: {
        flex: 1,
        backgroundColor: '#0d0d0d',
        alignItems: 'center',
        justifyContent: 'center',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingTop: 60,
        paddingBottom: 16,
    },
    title: {
        fontSize: 28,
        fontWeight: '700',
        color: '#fff',
    },
    signOut: {
        color: '#3b82f6',
        fontSize: 16,
    },
    filters: {
        flexDirection: 'row',
        paddingHorizontal: 16,
        gap: 8,
        marginBottom: 8,
    },
    filterChip: {
        paddingHorizontal: 14,
        paddingVertical: 6,
        borderRadius: 20,
        backgroundColor: '#1a1a1a',
        borderWidth: 1,
        borderColor: '#2a2a2a',
    },
    filterChipActive: {
        backgroundColor: '#1d4ed8',
        borderColor: '#3b82f6',
    },
    filterChipText: {
        color: '#888',
        fontSize: 14,
    },
    filterChipTextActive: {
        color: '#fff',
    },
    sortRow: {
        flexDirection: 'row',
        paddingHorizontal: 16,
        gap: 8,
        marginBottom: 8,
    },
    sortButton: {
        paddingHorizontal: 12,
        paddingVertical: 4,
    },
    sortButtonText: {
        color: '#aaa',
        fontSize: 13,
    },
    list: {
        paddingHorizontal: 16,
        paddingBottom: 32,
    },
    assetItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 14,
        borderBottomWidth: 1,
        borderBottomColor: '#1a1a1a',
    },
    assetLeft: {
        gap: 2,
    },
    assetSymbol: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    assetName: {
        color: '#666',
        fontSize: 13,
    },
    assetRight: {
        alignItems: 'flex-end',
        gap: 2,
    },
    assetPrice: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '500',
    },
    assetChange: {
        fontSize: 13,
        fontWeight: '500',
    },
    positive: {
        color: '#22c55e',
    },
    negative: {
        color: '#ef4444',
    },
    errorText: {
        color: '#ef4444',
        fontSize: 16,
    },
});
