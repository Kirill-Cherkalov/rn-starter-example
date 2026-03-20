import { ActivityIndicator, FlatList, Text, TouchableOpacity, View } from 'react-native';

import { useAssetsLoadState, useAssetSort, useAssetsStore, useFilteredAssetIds } from 'src/entities/assets';
import { AssetItem } from 'src/entities/assets/ui/assets-item';

import { styles } from './styles';

export const AssetsListScreen = () => {
    const { sort, handleSortChange } = useAssetSort();
    const assetIds = useFilteredAssetIds();
    const { isLoading, isError } = useAssetsLoadState();
    const filters = useAssetsStore(s => s.filters);
    const setFilter = useAssetsStore(s => s.setFilter);

    if (isLoading) {
        return (
            <View style={styles.centered}>
                <ActivityIndicator size="large" color="#3b82f6" />
            </View>
        );
    }

    if (isError) {
        return (
            <View style={styles.centered}>
                <Text style={styles.errorText}>Failed to load assets</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.filters}>
                {(['all', 'gainers', 'losers'] as const).map(option => (
                    <TouchableOpacity
                        key={option}
                        style={[styles.filterChip, filters.performance === option && styles.filterChipActive]}
                        onPress={() => setFilter('performance', option)}
                    >
                        <Text
                            style={[
                                styles.filterChipText,
                                filters.performance === option && styles.filterChipTextActive,
                            ]}
                        >
                            {option.charAt(0).toUpperCase() + option.slice(1)}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            <View style={styles.sortRow}>
                {(
                    [
                        { by: 'name', label: 'Name' },
                        { by: 'dpc', label: 'Change' },
                    ] as const
                ).map(({ by, label }) => (
                    <TouchableOpacity key={by} style={styles.sortButton} onPress={() => handleSortChange(by)}>
                        <Text style={styles.sortButtonText}>
                            {label}
                            {sort?.by === by ? (sort.direction === 'asc' ? ' ↑' : ' ↓') : ''}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            <FlatList
                data={assetIds}
                keyExtractor={id => String(id)}
                renderItem={({ item }) => <AssetItem assetId={item} />}
                contentContainerStyle={styles.list}
                windowSize={5}
                initialNumToRender={10}
            />
        </View>
    );
};
