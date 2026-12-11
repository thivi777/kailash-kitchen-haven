'use client';
import { useEffect, useState } from 'react';
import ProductCard from './ProductCard';
import { fetchProducts } from '@/lib/api';

export default function BestSellersGrid({ initialProducts }) {
  const [products, setProducts] = useState(initialProducts);

  useEffect(() => {
    let active = true;
    fetchProducts({ includeOutOfStock: 'false' })
      .then((data) => {
        if (active && Array.isArray(data?.products) && data.products.length > 0) {
          setProducts(data.products.slice(0, 4));
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="grid-4">
      {products.map((p) => (
        <ProductCard key={p.id} p={p} />
      ))}
    </div>
  );
}
