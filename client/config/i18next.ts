import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import translationES from '@/translations/es/translationES.json';
import translationCA from '@/translations/ca/translationCA.json';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      es: { translation: translationES },
      ca: { translation: translationCA },
    },
    lng: 'ca',
    fallbackLng: 'ca',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
