import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';

import ea from '../locales/ea.json';
import ha from '../locales/ha.json';
import ta from '../locales/ta.json';

const resources = {
  ea: { translation: ea },
  ha: { translation: ha },
  ta: { translation: ta },
};

i18n
  .use(initReactI18next)
  .init({
    compatibilityJSON: 'v3',
    resources,
    lng: Localization.locale || 'ea',
    fallbackLng: 'ea',
    interpolation: {
      escapeValue: false, // react already safes from xss
    },
  });

export default i18n;
