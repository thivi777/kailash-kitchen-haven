'use client';
import Link from 'next/link';
import RecipesExplorer from '@/components/RecipesExplorer';
import { RECIPES } from '@/lib/data';
import { useLanguage, translations } from '@/context/LanguageContext';

export default function Recipes() {
  const { language, mounted } = useLanguage();
  const t = (key) => {
    if (!mounted) return translations.en[key] || '';
    return translations[language]?.[key] || translations.en[key] || '';
  };

  return (
    <div className="wrap">
      <div className="crumb">
        <Link href="/">Home</Link> / <span>Recipes</span>
      </div>
      <span className="eyebrow">KAILASH</span>
      <h1>{t('recipesHeading')}</h1>
      <p className="sub">
        {t('recipesSubheading')}
      </p>
      <RecipesExplorer recipes={RECIPES} />
    </div>
  );
}
