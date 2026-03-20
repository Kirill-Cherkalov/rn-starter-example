import 'i18next';
// import all namespaces (for the default language, only)
import auth from './locales/en/auth.json';
import nonAuth from './locales/en/non-auth.json';

declare module 'i18next' {
    interface CustomTypeOptions {
        defaultNS: 'nonAuth';
        resources: {
            nonAuth: typeof nonAuth;
            auth: typeof auth;
        };
    }
}
