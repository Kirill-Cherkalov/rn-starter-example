import { queryOptions } from "@tanstack/react-query";

import type { Assets } from "src/shared/types/assets";
import { normalizeAssets } from "src/shared/utils/normalize-assets";
import { AuthData } from "../types";

import initialAssets from "./financial_assets.json";

export const assetsKeys = {
  all: ["assets"] as const,
  list: () => [...assetsKeys.all, "list"] as const,
};

export const createAssetsQueryOptions = (
  token: AuthData.AuthorizedData["token"],
) =>
  queryOptions({
    queryKey: assetsKeys.list(),
    // queryFn: () => apiClient.get<Assets.Asset[]>("/assets", { token }),
    queryFn: () => Promise.resolve(initialAssets as Assets.Asset[]),
    // refetchInterval: 1000,
    retry: 2,
    retryDelay: 1000,
    select: normalizeAssets,
  });
