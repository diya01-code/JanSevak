"use client";

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import en from './locales/en.json';
import hi from './locales/hi.json';
import te from './locales/te.json';
import as from './locales/as.json';
import gu from './locales/gu.json';
import kn from './locales/kn.json';
import ml from './locales/ml.json';
import mr from './locales/mr.json';
import or from './locales/or.json';
import pa from './locales/pa.json';
import ta from './locales/ta.json';
import bn from './locales/bn.json';
import ne from './locales/ne.json';
import kok from './locales/kok.json';
import mni from './locales/mni.json';
import ks from './locales/ks.json';
import sd from './locales/sd.json';
import sa from './locales/sa.json';
import mai from './locales/mai.json';
import doi from './locales/doi.json';
import sat from './locales/sat.json';
import lus from './locales/lus.json';
import brx from './locales/brx.json';

const resources = {
  en: { translation: en },
  hi: { translation: hi },
  te: { translation: te },
  as: { translation: as },
  gu: { translation: gu },
  kn: { translation: kn },
  ml: { translation: ml },
  mr: { translation: mr },
  or: { translation: or },
  pa: { translation: pa },
  ta: { translation: ta },
  bn: { translation: bn },
  ne: { translation: ne },
  kok: { translation: kok },
  mni: { translation: mni },
  ks: { translation: ks },
  sd: { translation: sd },
  sa: { translation: sa },
  mai: { translation: mai },
  doi: { translation: doi },
  sat: { translation: sat },
  lus: { translation: lus },
  brx: { translation: brx }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
      lookupLocalStorage: 'jansevak_language'
    },
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
