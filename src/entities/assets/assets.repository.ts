import { useQuery } from "@tanstack/react-query";

import { createAssetsQueryOptions } from "src/shared/queryOptions/create-assets-query-options";

type Props = {
  userId: string;
  token: string;
};

export const useAssetsQuery = ({ token }: Props) => {
  return useQuery(createAssetsQueryOptions(token));
};
