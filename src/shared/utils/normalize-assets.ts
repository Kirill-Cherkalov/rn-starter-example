import type { Assets } from 'src/shared/types/assets';

export const normalizeAssets = (assets: Assets.Asset[]): Assets.NormalizedAssets => {
    return assets.reduce<Assets.NormalizedAssets>(
        (acc, asset) => {
            acc.ids.push(asset.id);
            acc.staticAssetsData[asset.id] = {
                id: asset.id,
                name: asset.name,
                symbol: asset.symbol,
                type: asset.type,
                dailyChangePercent: asset.dailyChangePercent,
            };
            acc.dynamicAssetsData[asset.id] = {
                currentPrice: asset.currentPrice,
            };
            return acc;
        },
        { ids: [], staticAssetsData: {}, dynamicAssetsData: {} },
    );
};
