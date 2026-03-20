import { create } from 'zustand';

import type { Assets } from 'src/shared/types/assets';

type AssetsUIState = {
    filters: Assets.Filters;
    sort: Assets.SortState;
};

type AssetsActions = {
    setFilter: <T extends keyof Assets.Filters>(key: T, value: Assets.Filters[T]) => void;
    setSort: (sortBy: Assets.SortBy) => void;
    clearSort: () => void;
    resetFilters: () => void;
};

type AssetsStore = AssetsUIState & AssetsActions;

const defaultFilters: Assets.Filters = { performance: 'all', assetType: 'all' };

export const useAssetsStore = create<AssetsStore>()(set => ({
    filters: defaultFilters,
    sort: null,

    setFilter: (key, value) => set(s => ({ filters: { ...s.filters, [key]: value } })),

    setSort: sortBy =>
        set(s => ({
            sort:
                s.sort?.by === sortBy
                    ? { ...s.sort, direction: s.sort.direction === 'asc' ? 'desc' : 'asc' }
                    : { by: sortBy, direction: 'asc' },
        })),

    clearSort: () => set({ sort: null }),

    resetFilters: () => set({ filters: defaultFilters, sort: null }),
}));
