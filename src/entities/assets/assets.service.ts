import { useCallback, useMemo, useState } from 'react';

import type { Assets } from 'src/shared/types/assets';

import { useAssetsQuery } from './assets.repository';
import { useAssetsStore } from './assets.store';

const collator = new Intl.Collator('en');

const applyFilters = (
    ids: number[],
    staticAssetsData: Record<number, Assets.StaticAssetData>,
    filters: Assets.Filters,
): number[] => {
    if (filters.performance === 'all' && filters.assetType === 'all') {
        return ids;
    }

    return ids.filter(id => {
        const asset = staticAssetsData[id];
        const checks: boolean[] = [];

        if (filters.performance === 'gainers') {
            checks.push(asset.dailyChangePercent > 0);
        } else if (filters.performance === 'losers') {
            checks.push(asset.dailyChangePercent < 0);
        }

        if (filters.assetType === 'crypto') {
            checks.push(asset.type === 'crypto');
        } else if (filters.assetType === 'stock') {
            checks.push(asset.type === 'stock');
        }

        return checks.length === 0 || checks.every(Boolean);
    });
};

const applySorting = (
    ids: number[],
    staticAssetsData: Record<number, Assets.StaticAssetData>,
    sort: Assets.SortState,
): number[] => {
    if (!sort) return ids;

    const dir = sort.direction === 'asc' ? 1 : -1;
    const sorted = [...ids];

    if (sort.by === 'name') {
        sorted.sort((a, b) => dir * collator.compare(staticAssetsData[a].name, staticAssetsData[b].name));
    } else if (sort.by === 'dpc') {
        sorted.sort((a, b) => dir * (staticAssetsData[a].dailyChangePercent - staticAssetsData[b].dailyChangePercent));
    }

    return sorted;
};

export const useFilteredAssetIds = () => {
    const { data } = useAssetsQuery();
    const filters = useAssetsStore(s => s.filters);
    const sort = useAssetsStore(s => s.sort);

    return useMemo(() => {
        if (!data) return [];
        const filtered = applyFilters(data.ids, data.staticAssetsData, filters);
        return applySorting(filtered, data.staticAssetsData, sort);
    }, [data, filters, sort]);
};

export const useSimilarAssetIds = (assetId: number, sortState: Assets.SortState) => {
    const { data } = useAssetsQuery();

    return useMemo(() => {
        if (!data) return [];
        const currentAsset = data.staticAssetsData[assetId];

        const similarIds = data.ids.filter(id => {
            if (id === assetId) return false;
            return data.staticAssetsData[id].type === currentAsset.type;
        });

        return applySorting(similarIds, data.staticAssetsData, sortState);
    }, [data, assetId, sortState]);
};

export const useAssetData = (assetId: number) => {
    const { data, isLoading, isError } = useAssetsQuery();

    return useMemo(
        () => ({
            static: data?.staticAssetsData[assetId] ?? null,
            dynamic: data?.dynamicAssetsData[assetId] ?? null,
            isLoading,
            isError,
        }),
        [data, assetId, isLoading, isError],
    );
};

export const useAssetsLoadState = () => {
    const { isLoading, isError, isFetching } = useAssetsQuery();
    return { isLoading, isError, isFetching };
};

export const useAssetSort = (initialSort: Assets.SortState = null) => {
    const [sort, setSort] = useState<Assets.SortState>(initialSort);

    const handleSortChange = useCallback((sortBy: Assets.SortBy) => {
        setSort(prev => {
            if (prev?.by === sortBy) {
                return {
                    ...prev,
                    direction: prev.direction === 'asc' ? 'desc' : 'asc',
                };
            }
            return { by: sortBy, direction: 'asc' };
        });
    }, []);

    const clearSort = useCallback(() => {
        setSort(null);
    }, []);

    return { sort, handleSortChange, clearSort };
};
