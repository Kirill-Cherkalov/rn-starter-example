import { useLocalSearchParams } from 'expo-router';
import { ActivityIndicator, FlatList, Text, TouchableOpacity, View } from 'react-native';

import { useAssetData, useAssetSort, useSimilarAssetIds } from 'src/entities/assets';
import { AssetItem } from 'src/entities/assets/ui/assets-item';

import { styles } from './styles';

export const AssetDetailsScreen = () => {
    const { id } = useLocalSearchParams<{ id: string }>();
    const assetId = Number(id);
    const { sort, handleSortChange } = useAssetSort();

    const { static: staticData, dynamic, isLoading } = useAssetData(assetId);
    const similarIds = useSimilarAssetIds(assetId, sort);

    if (isLoading) {
        return (
            <View style={styles.centered}>
                <ActivityIndicator size="large" color="#3b82f6" />
            </View>
        );
    }

    if (!staticData || !dynamic) {
        return (
            <View style={styles.centered}>
                <Text style={styles.errorText}>Asset not found</Text>
            </View>
        );
    }

    const isPositive = staticData.dailyChangePercent >= 0;

    return (
        <View style={styles.container}>
            <View style={styles.hero}>
                <Text style={styles.symbol}>{staticData.symbol}</Text>
                <Text style={styles.name}>{staticData.name}</Text>
                <Text style={styles.price}>${dynamic.currentPrice.toFixed(2)}</Text>
                <Text style={[styles.change, isPositive ? styles.positive : styles.negative]}>
                    {isPositive ? '+' : ''}
                    {staticData.dailyChangePercent.toFixed(2)}%
                </Text>
                <View style={styles.badge}>
                    <Text style={styles.badgeText}>{staticData.type.toUpperCase()}</Text>
                </View>
            </View>

            <View style={styles.similarSection}>
                <View style={styles.similarHeader}>
                    <Text style={styles.similarTitle}>Similar Assets</Text>
                    <View style={styles.sortRow}>
                        {(
                            [
                                { by: 'name', label: 'Name' },
                                { by: 'dpc', label: 'Change' },
                            ] as const
                        ).map(({ by, label }) => (
                            <TouchableOpacity key={by} onPress={() => handleSortChange(by)}>
                                <Text style={styles.sortText}>
                                    {label}
                                    {sort?.by === by ? (sort.direction === 'asc' ? ' ↑' : ' ↓') : ''}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                <FlatList
                    data={similarIds}
                    keyExtractor={item => String(item)}
                    renderItem={({ item }) => <AssetItem assetId={item} />}
                    windowSize={5}
                />
            </View>
        </View>
    );
};
