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
        paddingHorizontal: 16,
        paddingTop: 60,
        paddingBottom: 8,
    },
    back: {
        color: '#3b82f6',
        fontSize: 16,
    },
    hero: {
        paddingHorizontal: 16,
        paddingVertical: 24,
        borderBottomWidth: 1,
        borderBottomColor: '#1a1a1a',
        gap: 4,
    },
    symbol: {
        color: '#fff',
        fontSize: 32,
        fontWeight: '700',
    },
    name: {
        color: '#666',
        fontSize: 16,
    },
    price: {
        color: '#fff',
        fontSize: 28,
        fontWeight: '600',
        marginTop: 8,
    },
    change: {
        fontSize: 18,
        fontWeight: '500',
    },
    positive: {
        color: '#22c55e',
    },
    negative: {
        color: '#ef4444',
    },
    badge: {
        alignSelf: 'flex-start',
        marginTop: 8,
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 6,
        backgroundColor: '#1a1a1a',
    },
    badgeText: {
        color: '#888',
        fontSize: 12,
        fontWeight: '600',
    },
    similarSection: {
        flex: 1,
        paddingHorizontal: 16,
        paddingTop: 16,
    },
    similarHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    similarTitle: {
        color: '#fff',
        fontSize: 20,
        fontWeight: '600',
    },
    sortRow: {
        flexDirection: 'row',
        gap: 12,
    },
    sortText: {
        color: '#aaa',
        fontSize: 13,
    },
    similarItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 14,
        borderBottomWidth: 1,
        borderBottomColor: '#1a1a1a',
    },
    itemSymbol: {
        color: '#fff',
        fontSize: 15,
        fontWeight: '600',
    },
    itemName: {
        color: '#666',
        fontSize: 13,
    },
    itemRight: {
        alignItems: 'flex-end',
        gap: 2,
    },
    itemPrice: {
        color: '#fff',
        fontSize: 15,
        fontWeight: '500',
    },
    itemChange: {
        fontSize: 13,
        fontWeight: '500',
    },
    errorText: {
        color: '#ef4444',
        fontSize: 16,
    },
});
