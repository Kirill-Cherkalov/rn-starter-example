export namespace Assets {
    export type AssetType = 'crypto' | 'stock';

    export type Filters = {
        performance: 'all' | 'gainers' | 'losers';
        assetType: 'all' | 'stock' | 'crypto';
    };

    export type SortBy = 'name' | 'dpc';
    export type SortDirection = 'asc' | 'desc';
    export type SortState = { by: SortBy; direction: SortDirection } | null;

    export type Asset = {
        id: number;
        name: string;
        symbol: string;
        type: AssetType;
        currentPrice: number;
        dailyChangePercent: number;
    };

    export type StaticAssetData = Omit<Asset, 'currentPrice'>;
    export type DynamicAssetData = Pick<Asset, 'currentPrice'>;

    export type NormalizedAssets = {
        ids: number[];
        staticAssetsData: Record<number, StaticAssetData>;
        dynamicAssetsData: Record<number, DynamicAssetData>;
    };
}
