import { useRouter, type Href } from 'expo-router';
import { Text, TouchableOpacity, View } from 'react-native';

import { useAssetData } from 'src/entities/assets';

import { styles } from './styles';

export const AssetItem = ({ assetId }: { assetId: number }) => {
    const { static: staticData, dynamic } = useAssetData(assetId);
    const router = useRouter();

    if (!staticData || !dynamic) return null;

    const isPositive = staticData.dailyChangePercent >= 0;

    return (
        <TouchableOpacity
            style={styles.assetItem}
            onPress={() =>
                router.push({
                    pathname: '/(tabs)/assets/[id]',
                    params: { id: assetId },
                } as unknown as Href)
            }
        >
            <View style={styles.assetLeft}>
                <Text style={styles.assetSymbol}>{staticData.symbol}</Text>
                <Text style={styles.assetName}>{staticData.name}</Text>
            </View>
            <View style={styles.assetRight}>
                <Text style={styles.assetPrice}>${dynamic.currentPrice.toFixed(2)}</Text>
                <Text style={[styles.assetChange, isPositive ? styles.positive : styles.negative]}>
                    {isPositive ? '+' : ''}
                    {staticData.dailyChangePercent.toFixed(2)}%
                </Text>
            </View>
        </TouchableOpacity>
    );
};
