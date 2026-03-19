import { useLocalSearchParams, useRouter, type Href } from "expo-router";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import {
  useAssetData,
  useAssetSort,
  useSimilarAssetIds,
} from "src/entities/assets";

export default function AssetDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const assetId = Number(id);
  const router = useRouter();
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
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.back}>{"← Back"}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.hero}>
        <Text style={styles.symbol}>{staticData.symbol}</Text>
        <Text style={styles.name}>{staticData.name}</Text>
        <Text style={styles.price}>${dynamic.currentPrice.toFixed(2)}</Text>
        <Text
          style={[
            styles.change,
            isPositive ? styles.positive : styles.negative,
          ]}
        >
          {isPositive ? "+" : ""}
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
                { by: "name", label: "Name" },
                { by: "dpc", label: "Change" },
              ] as const
            ).map(({ by, label }) => (
              <TouchableOpacity key={by} onPress={() => handleSortChange(by)}>
                <Text style={styles.sortText}>
                  {label}
                  {sort?.by === by
                    ? sort.direction === "asc"
                      ? " ↑"
                      : " ↓"
                    : ""}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <FlatList
          data={similarIds}
          keyExtractor={(item) => String(item)}
          renderItem={({ item }) => <SimilarAssetRow assetId={item} />}
          windowSize={5}
        />
      </View>
    </View>
  );
}

const SimilarAssetRow = ({ assetId }: { assetId: number }) => {
  const { static: staticData, dynamic } = useAssetData(assetId);
  const router = useRouter();

  if (!staticData || !dynamic) return null;

  const isPositive = staticData.dailyChangePercent >= 0;

  return (
    <TouchableOpacity
      style={styles.similarItem}
      onPress={() =>
        router.push({
          pathname: "/(tabs)/assets/[id]",
          params: { id: assetId },
        } as unknown as Href)
      }
    >
      <View>
        <Text style={styles.itemSymbol}>{staticData.symbol}</Text>
        <Text style={styles.itemName}>{staticData.name}</Text>
      </View>
      <View style={styles.itemRight}>
        <Text style={styles.itemPrice}>${dynamic.currentPrice.toFixed(2)}</Text>
        <Text
          style={[
            styles.itemChange,
            isPositive ? styles.positive : styles.negative,
          ]}
        >
          {isPositive ? "+" : ""}
          {staticData.dailyChangePercent.toFixed(2)}%
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0d0d0d",
  },
  centered: {
    flex: 1,
    backgroundColor: "#0d0d0d",
    alignItems: "center",
    justifyContent: "center",
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 60,
    paddingBottom: 8,
  },
  back: {
    color: "#3b82f6",
    fontSize: 16,
  },
  hero: {
    paddingHorizontal: 16,
    paddingVertical: 24,
    borderBottomWidth: 1,
    borderBottomColor: "#1a1a1a",
    gap: 4,
  },
  symbol: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "700",
  },
  name: {
    color: "#666",
    fontSize: 16,
  },
  price: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "600",
    marginTop: 8,
  },
  change: {
    fontSize: 18,
    fontWeight: "500",
  },
  positive: {
    color: "#22c55e",
  },
  negative: {
    color: "#ef4444",
  },
  badge: {
    alignSelf: "flex-start",
    marginTop: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    backgroundColor: "#1a1a1a",
  },
  badgeText: {
    color: "#888",
    fontSize: 12,
    fontWeight: "600",
  },
  similarSection: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  similarHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  similarTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "600",
  },
  sortRow: {
    flexDirection: "row",
    gap: 12,
  },
  sortText: {
    color: "#aaa",
    fontSize: 13,
  },
  similarItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#1a1a1a",
  },
  itemSymbol: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
  },
  itemName: {
    color: "#666",
    fontSize: 13,
  },
  itemRight: {
    alignItems: "flex-end",
    gap: 2,
  },
  itemPrice: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "500",
  },
  itemChange: {
    fontSize: 13,
    fontWeight: "500",
  },
  errorText: {
    color: "#ef4444",
    fontSize: 16,
  },
});
