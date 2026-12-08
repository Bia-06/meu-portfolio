/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useEffect, useState } from 'react';
import { content } from '../data/i18n';

const SettingsContext = createContext(null);

const readStored = (key, fallback, allowed) => {
  try {
    const value = localStorage.getItem(key);
    return allowed.includes(value) ? value : fallback;
  } catch {
    return fallback;
  }
};

export function SettingsProvider({ children }) {
  const [theme, setTheme] = useState(() => readStored('theme', 'dark', ['dark', 'light']));
  const [language, setLanguage] = useState(() => readStored('language', 'pt', ['pt', 'en']));

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    try {
      localStorage.setItem('theme', theme);
    } catch {
      /* armazenamento indisponível */
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en';
    try {
      localStorage.setItem('language', language);
    } catch {
      /* armazenamento indisponível */
    }
  }, [language]);

  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'));
  const toggleLanguage = () => setLanguage((l) => (l === 'pt' ? 'en' : 'pt'));

  return (
    <SettingsContext.Provider
      value={{ theme, toggleTheme, language, toggleLanguage, t: content[language] }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export const useSettings = () => useContext(SettingsContext);
