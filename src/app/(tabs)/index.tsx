import { useRouter, type Href } from "expo-router";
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
  useAssetsLoadState,
  useAssetSort,
  useAssetsStore,
  useFilteredAssetIds,
} from "src/entities/assets";
import { useSignOut } from "src/entities/authorization";

const AssetItem = ({ assetId }: { assetId: number }) => {
  const { static: staticData, dynamic } = useAssetData(assetId);
  const router = useRouter();

  if (!staticData || !dynamic) return null;

  const isPositive = staticData.dailyChangePercent >= 0;

  return (
    <TouchableOpacity
      style={styles.assetItem}
      onPress={() =>
        router.push({
          pathname: "/(tabs)/assets/[id]",
          params: { id: assetId },
        } as unknown as Href)
      }
    >
      <View style={styles.assetLeft}>
        <Text style={styles.assetSymbol}>{staticData.symbol}</Text>
        <Text style={styles.assetName}>{staticData.name}</Text>
      </View>
      <View style={styles.assetRight}>
        <Text style={styles.assetPrice}>
          ${dynamic.currentPrice.toFixed(2)}
        </Text>
        <Text
          style={[
            styles.assetChange,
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

export default function HomeScreen() {
  const { sort, handleSortChange } = useAssetSort();
  const assetIds = useFilteredAssetIds();
  const { isLoading, isError } = useAssetsLoadState();
  const filters = useAssetsStore((s) => s.filters);
  const setFilter = useAssetsStore((s) => s.setFilter);
  const signOut = useSignOut();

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
      <View style={styles.header}>
        <Text style={styles.title}>Assets</Text>
        <TouchableOpacity onPress={signOut}>
          <Text style={styles.signOut}>Sign Out</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.filters}>
        {(["all", "gainers", "losers"] as const).map((option) => (
          <TouchableOpacity
            key={option}
            style={[
              styles.filterChip,
              filters.performance === option && styles.filterChipActive,
            ]}
            onPress={() => setFilter("performance", option)}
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
            { by: "name", label: "Name" },
            { by: "dpc", label: "Change" },
          ] as const
        ).map(({ by, label }) => (
          <TouchableOpacity
            key={by}
            style={styles.sortButton}
            onPress={() => handleSortChange(by)}
          >
            <Text style={styles.sortButtonText}>
              {label}
              {sort?.by === by ? (sort.direction === "asc" ? " ↑" : " ↓") : ""}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={assetIds}
        keyExtractor={(id) => String(id)}
        renderItem={({ item }) => <AssetItem assetId={item} />}
        contentContainerStyle={styles.list}
        windowSize={5}
        initialNumToRender={10}
      />
    </View>
  );
}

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
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 60,
    paddingBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#fff",
  },
  signOut: {
    color: "#3b82f6",
    fontSize: 16,
  },
  filters: {
    flexDirection: "row",
    paddingHorizontal: 16,
    gap: 8,
    marginBottom: 8,
  },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: "#1a1a1a",
    borderWidth: 1,
    borderColor: "#2a2a2a",
  },
  filterChipActive: {
    backgroundColor: "#1d4ed8",
    borderColor: "#3b82f6",
  },
  filterChipText: {
    color: "#888",
    fontSize: 14,
  },
  filterChipTextActive: {
    color: "#fff",
  },
  sortRow: {
    flexDirection: "row",
    paddingHorizontal: 16,
    gap: 8,
    marginBottom: 8,
  },
  sortButton: {
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  sortButtonText: {
    color: "#aaa",
    fontSize: 13,
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  assetItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#1a1a1a",
  },
  assetLeft: {
    gap: 2,
  },
  assetSymbol: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  assetName: {
    color: "#666",
    fontSize: 13,
  },
  assetRight: {
    alignItems: "flex-end",
    gap: 2,
  },
  assetPrice: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "500",
  },
  assetChange: {
    fontSize: 13,
    fontWeight: "500",
  },
  positive: {
    color: "#22c55e",
  },
  negative: {
    color: "#ef4444",
  },
  errorText: {
    color: "#ef4444",
    fontSize: 16,
  },
});
