import { createContext, useContext } from 'react';

import { AuthUserContextT } from 'src/shared/types';

export const AuthUserContext = createContext<AuthUserContextT.AuthUserContext>({
    userId: '',
    token: '',
});

export const useAuthUserContext = () => {
    return useContext(AuthUserContext);
};
