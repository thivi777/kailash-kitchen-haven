'use client';

import { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const translations = {
  en: {
    home: 'Home',
    shop: 'Shop',
    categories: 'Categories',
    recipes: 'Recipes',
    language: 'Language',
    about: 'About',
    search: 'Search spices',
    whatsapp: 'WhatsApp us',
    contact: 'Contact us on WhatsApp',
    ourStory: 'Our Story',
    // Categories (English)
    'Coffee Powder Collection': 'Coffee Powder Collection',
    'Spice Collection': 'Spice Collection',
    'Traditional Powder Collection': 'Traditional Powder Collection',
    'Traditional Homemade Specialities': 'Traditional Homemade Specialities',
    'Pickle Collection': 'Pickle Collection',
    // Category descriptions (English)
    'cat_Coffee Powder Collection': 'Premium roasted & ground Ceylon coffee with spice blends',
    'cat_Spice Collection': 'Pure, vibrant spices & masala blends for everyday cooking',
    'cat_Traditional Powder Collection': 'Classic powders & flours for traditional Sri Lankan recipes',
    'cat_Traditional Homemade Specialities': 'Time-tested recipes ground fresh in small batches',
    'cat_Pickle Collection': 'Homemade pickles with authentic, natural spices',
    // Product names (English)
    'normal-coffee-powder': 'Normal Coffee Powder',
    'sukku-coffee-powder': 'Sukku Coffee Powder',
    'masala-coffee-powder': 'Masala Coffee Powder',
    'chilli-powder': 'Chilli Powder',
    'turmeric-powder-spice': 'Turmeric Powder',
    'jaffna-taste-curry-powder': 'Jaffna Taste Curry Powder',
    'thiriposa-powder': 'Thiriposa Powder',
    'rice-flour': 'Rice Flour',
    'vadagam-powder': 'Vadagam',
    'pickles-mixed': 'Homemade Pickles',
  },
  ta: {
    home: 'முகப்பு',
    shop: 'கடை',
    categories: 'வகைகள்',
    recipes: 'சமையல்',
    language: 'மொழி',
    about: 'பற்றி',
    search: 'மசாலா தேடு',
    whatsapp: 'WhatsApp',
    contact: 'WhatsApp இல் எங்களை தொடர்பு கொள்ளவும்',
    ourStory: 'எங்கள் கதை',
    // Categories (Tamil)
    'Coffee Powder Collection': 'காபி பொடி தொகுப்பு',
    'Spice Collection': 'மசாலா தொகுப்பு',
    'Traditional Powder Collection': 'பாரம்பரிய பொடி தொகுப்பு',
    'Traditional Homemade Specialities': 'பாரம்பரிய வீட்டுப் சிறப்புக்கள்',
    'Pickle Collection': 'ஊறுகாய் தொகுப்பு',
    // Category descriptions (Tamil)
    'cat_Coffee Powder Collection': 'சிறந்த வறுத்த செயிலோன் காபி பொடி மசாலா கலவையுடன்',
    'cat_Spice Collection': 'தினசரி சமையலுக்கான தூய, ஜீவন்த மசாலா கலவைகள்',
    'cat_Traditional Powder Collection': 'பாரம்பரிய இலங்கை சமையல் சமையலுக்கான பொடிகள்',
    'cat_Traditional Homemade Specialities': 'சிறிய பட்டியில் புதிதாக அரைக்கப்பட்ட கால சோதிக்கப்பட்ட சமையல்',
    'cat_Pickle Collection': 'உண்மை, இயற்கை மசாலாக்களுடன் வீட்டில் செய்யப்பட்ட ஊறுகாய்',
    // Product names (Tamil)
    'normal-coffee-powder': 'சாதாரண காபி பொடி',
    'sukku-coffee-powder': 'சுக்கு காபி பொடி',
    'masala-coffee-powder': 'மசாலா காபி பொடி',
    'chilli-powder': 'மிளகாய் பொடி',
    'turmeric-powder-spice': 'மஞ்சள் பொடி',
    'jaffna-taste-curry-powder': 'யாழ்ப்பாண சுவை கறிபொடி',
    'thiriposa-powder': 'திரிபொசா பொடி',
    'rice-flour': 'அரிசி மாவு',
    'vadagam-powder': 'வடையம்',
    'pickles-mixed': 'வீட்டில் செய்த ஊறுகாய்',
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
