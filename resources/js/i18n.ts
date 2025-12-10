import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import id from './locales/id/translation.json';
import en from './locales/en/translation.json';
import tl from './locales/tl/translation.json';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      id: { translation: id },
      en: { translation: en },
      tl: { translation: tl },

    },
    lng: 'id', // default bahasa
    fallbackLng: 'id',
    interpolation: { escapeValue: false },

  });

export default i18n;
