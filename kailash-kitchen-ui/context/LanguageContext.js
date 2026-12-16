'use client';

import { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const translations = {
  en: {
    home: 'Home',
    shop: 'Shop',
    categories: 'Categories',
    recipes: 'Recipes',
    about: 'About',
    search: 'Search spices',
    whatsapp: 'WhatsApp us',
    contact: 'Contact us on WhatsApp',
    ourStory: 'Our Story',
  },
  ta: {
    home: 'முகப்பு',
    shop: 'கடை',
    categories: 'வகைகள்',
    recipes: 'சமையல்',
    about: 'பற்றி',
    search: 'மசாலா தேடு',
    whatsapp: 'WhatsApp',
    contact: 'WhatsApp இல் எங்களை தொடர்பு கொள்ளவும்',
    ourStory: 'எங்கள் கதை',
  },
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('en');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Load language from localStorage on mount
    const saved = localStorage.getItem('kailash-language') || 'en';
    setLanguage(saved);
    setMounted(true);
  }, []);

  const switchLanguage = (lang) => {
    setLanguage(lang);
    localStorage.setItem('kailash-language', lang);
  };

  return (
    <LanguageContext.Provider value={{ language, switchLanguage, mounted }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
