import { useQuery } from '@tanstack/react-query';

import { useAuthUserContext } from 'src/shared/contexts/auth-user-context';
import { createAssetsQueryOptions } from 'src/shared/query-options/create-assets-query-options';

export const useAssetsQuery = () => {
    const { token } = useAuthUserContext();
    return useQuery(createAssetsQueryOptions(token));
};
