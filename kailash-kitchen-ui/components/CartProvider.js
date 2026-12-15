'use client';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { DELIVERY_ZONES, FREE_DELIVERY_THRESHOLD, PRODUCTS, SIZES, unitPrice } from '@/lib/data';
import { fetchProducts } from '@/lib/api';
import { DEFAULT_WHATSAPP_NUMBER } from '@/lib/whatsapp';

const CartContext = createContext(null);
export const useCart = () => useContext(CartContext);

export default function CartProvider({ children }) {
  const [lines, setLines] = useState([]);
  const [products, setProducts] = useState(PRODUCTS);
  const [deliveryZones, setDeliveryZones] = useState(DELIVERY_ZONES);
  const [freeDeliveryThreshold, setFreeDeliveryThreshold] = useState(FREE_DELIVERY_THRESHOLD);
  const [whatsappNumber, setWhatsappNumber] = useState(DEFAULT_WHATSAPP_NUMBER);
  const [catalogLoading, setCatalogLoading] = useState(true);
  const [catalogError, setCatalogError] = useState('');
  const [ready, setReady] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    let active = true;
    fetchProducts()
      .then((data) => {
        if (!active) return;
        if (Array.isArray(data.products)) setProducts(data.products);
        if (Array.isArray(data.deliveryZones) && data.deliveryZones.length) {
          setDeliveryZones(data.deliveryZones);
        }
        if (typeof data.whatsappNumber === 'string' && data.whatsappNumber.trim()) {
          setWhatsappNumber(data.whatsappNumber);
        }
        if (Number.isFinite(data.freeDeliveryThreshold)) {
          setFreeDeliveryThreshold(data.freeDeliveryThreshold);
        }
      })
      .catch((error) => {
        if (active) setCatalogError(error.message || 'Unable to refresh the product catalog.');
      })
      .finally(() => {
        if (active) setCatalogLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('sh-cart') || '[]');
      setLines(
        Array.isArray(saved)
          ? saved
              .filter(
                (line) =>
                  typeof line?.id === 'string' &&
                  Object.prototype.hasOwnProperty.call(SIZES, line.size) &&
                  Number.isInteger(line.qty) &&
                  line.qty >= 1 &&
                  line.qty <= 99
              )
              .slice(0, 50)
          : []
      );
    } catch (e) {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) {
      try {
        localStorage.setItem('sh-cart', JSON.stringify(lines));
      } catch (e) {}
    }
  }, [lines, ready]);

  const add = (id, size = '250g', qty = 1, openOnAdd = false) => {
    const product = products.find((item) => item.id === id);
    if (
      catalogLoading ||
      catalogError ||
      !product ||
      product.inStock === false ||
      !Object.prototype.hasOwnProperty.call(SIZES, size) ||
      !Number.isInteger(qty) ||
      qty < 1
    ) {
      return;
    }
    setLines((ls) => {
      const hit = ls.find((l) => l.id === id && l.size === size);
      return hit
        ? ls.map((l) => (l === hit ? { ...l, qty: Math.min(99, l.qty + qty) } : l))
        : ls.length >= 50
          ? ls
          : [...ls, { id, size, qty: Math.min(99, qty) }];
    });
    if (openOnAdd) setDrawerOpen(true);
  };

  const changeQty = (i, n) =>
    setLines((ls) =>
      ls.map((l, k) =>
        k === i ? { ...l, qty: Math.max(1, Math.min(99, l.qty + n)) } : l
      )
    );

  const remove = (i) => setLines((ls) => ls.filter((_, k) => k !== i));
  const clear = () => setLines([]);

  const count = lines.reduce((n, l) => n + l.qty, 0);
  const findLiveProduct = (id) => products.find((p) => p.id === id);
  const subtotal = useMemo(
    () =>
      lines.reduce((n, l) => {
        const product = products.find((item) => item.id === l.id);
        return product ? n + unitPrice(product, l.size) * l.qty : n;
      }, 0),
    [lines, products]
  );
  const unavailableCount = lines.filter((line) => {
    const product = products.find((item) => item.id === line.id);
    return !product || product.inStock === false;
  }).length;

  return (
    <CartContext.Provider
      value={{
        lines,
        products,
        findProduct: findLiveProduct,
        deliveryZones,
        freeDeliveryThreshold,
        whatsappNumber,
        catalogLoading,
        catalogError,
        unavailableCount,
        add,
        changeQty,
        remove,
        clear,
        count,
        subtotal,
        drawerOpen,
        openDrawer: () => setDrawerOpen(true),
        closeDrawer: () => setDrawerOpen(false),
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
