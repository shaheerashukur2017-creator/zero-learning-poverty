'use client';
import { createContext, useContext } from 'react';

export const LangContext = createContext('en');

// t('English', 'বাংলা') returns the text for the current language.
export function useT() {
  const lang = useContext(LangContext);
  return (en, bn) => (lang === 'bn' ? bn : en);
}
