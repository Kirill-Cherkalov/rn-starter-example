import { useMutation, useQuery } from '@tanstack/react-query';

import {
  createSignInMutationOptions,
  createVerifyTokenQueryOptions,
} from 'src/shared/queryOptions/create-auth-query-options';

export const useSignInMutation = () => useMutation(createSignInMutationOptions());

export const useVerifyTokenQuery = (token: string | null) =>
  useQuery(createVerifyTokenQueryOptions(token));
