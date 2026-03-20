import { getLocales } from 'expo-localization';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import authEn from './locales/en/auth.json';
import nonAuthEn from './locales/en/non-auth.json';
import authPl from './locales/pl/auth.json';
import nonAuthPl from './locales/pl/non-auth.json';

const fallbackLanguage = 'pl';

const namespaces = {
    nonAuth: 'non-auth',
    auth: 'auth',
} as const;

const deviceLanguage = getLocales()[0]?.languageCode ?? fallbackLanguage;

const resources = {
    pl: { nonAuth: nonAuthPl, auth: authPl },
    en: { nonAuth: nonAuthEn, auth: authEn },
} as const;

const defaultNS = namespaces.nonAuth;

i18n.use(initReactI18next).init({
    resources,
    lng: deviceLanguage,
    fallbackLng: fallbackLanguage,
    interpolation: {
        escapeValue: false, // Required for React / React Native
    },
    debug: __DEV__,
    ns: [namespaces.nonAuth, namespaces.auth],
    defaultNS,
});

export { defaultNS, i18n, namespaces };
