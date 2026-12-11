import Link from 'next/link';
import ShopCatalog from '@/components/ShopCatalog';
import { PRODUCTS } from '@/lib/data';

export const metadata = {
  title: 'Shop – KAILASH – Homemade Foods & Powders',
  description: 'Browse authentic powder products, single-origin spices, and small-batch blends.',
};

export default function Shop({ searchParams }) {
  const cat = searchParams?.cat || '';
  return (
    <div className="wrap">
      <div className="crumb">
        <Link href="/">Home</Link> / <Link href="/shop">Shop</Link>
        {cat && (
          <>
            {' '}
            / <span>{cat}</span>
          </>
        )}
      </div>
      <span className="eyebrow">Single-Origin Pantry</span>
      <h1>The Spice Shelf</h1>
      <p className="sub">
        Every pouch and jar, milled fresh in small batches and sealed for aroma.
      </p>
      <ShopCatalog products={PRODUCTS} initialCat={cat} />
    </div>
  );
}
