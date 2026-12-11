import Link from 'next/link';
import RecipesExplorer from '@/components/RecipesExplorer';
import { RECIPES } from '@/lib/data';

export const metadata = {
  title: 'Recipes – KAILASH – Homemade Foods & Powders',
  description: 'Everyday curries, spiced chai, and home-cooked recipes paired with KAILASH homemade masalas.',
};

export default function Recipes() {
  return (
    <div className="wrap">
      <div className="crumb">
        <Link href="/">Home</Link> / <span>Recipes</span>
      </div>
      <span className="eyebrow">KAILASH</span>
      <h1>Recipes and cooking ideas</h1>
      <p className="sub">
        Everyday Sri Lankan curries, aromatic rice, and warming infusions—click any recipe to shop its exact spices.
      </p>
      <RecipesExplorer recipes={RECIPES} />
    </div>
  );
}
