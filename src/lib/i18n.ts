import i18n from "i18next";
import { initReactI18next } from "react-i18next";

export const defaultNS = "common";
export const resources = {
  en: {
    common: {
      welcome: "Welcome",
      hello: "Hello",
      language: "Language",
      loading: "Loading...",
    },
  },
  zh: {
    common: {
      welcome: "欢迎",
      hello: "你好",
      language: "语言",
      loading: "加载中...",
    },
  },
  ja: {
    common: {
      welcome: "ようこそ",
      hello: "こんにちは",
      language: "言語",
      loading: "読み込み中...",
    },
  },
} as const;

i18n.use(initReactI18next).init({
  resources,
  lng: "en",
  fallbackLng: "en",
  defaultNS,
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
