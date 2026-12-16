'use client';

import { useMemo, useState } from 'react';
import { createProduct, deleteProduct, fmt, updateProduct } from '@/lib/adminApi';

const CATEGORIES = [
  'Coffee Powder Collection',
  'Spice Collection',
  'Traditional Powder Collection',
  'Traditional Homemade Specialities',
  'Pickle Collection',
];

const EMPTY_PRODUCT = {
  name: '',
  cat: 'Spice Collection',
  price: '',
  origin: 'Home Kitchen',
  form: 'powder',
  image: '',
  batch: '',
  heat: '2',
  flavorNote: '',
  description: '',
  uses: '',
  storage: '',
  color: '#8A3B1B',
  inStock: true,
};

function toDraft(product) {
  return {
    ...EMPTY_PRODUCT,
    ...product,
    price: String(product.price ?? ''),
    heat: String(product.heat ?? 2),
    image: product.image || '',
    uses: Array.isArray(product.uses) ? product.uses.join(', ') : product.uses || '',
  };
}

function ProductFields({ value, onChange }) {
  const set = (key, fieldValue) => onChange({ ...value, [key]: fieldValue });

  return (
    <div className="product-form-grid">
      <label className="product-field">
        <span>Product name *</span>
        <input
          className="input"
          required
          maxLength={100}
          value={value.name}
          onChange={(event) => set('name', event.target.value)}
          placeholder="For example, Roasted Curry Powder"
        />
      </label>
      <label className="product-field">
        <span>Category *</span>
        <select
          className="select"
          value={value.cat}
          onChange={(event) => set('cat', event.target.value)}
        >
          {CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </label>
      <label className="product-field">
        <span>Price for 250g (Rs.) *</span>
        <input
          className="input"
          type="number"
          min="1"
          step="1"
          required
          value={value.price}
          onChange={(event) => set('price', event.target.value)}
          placeholder="490"
        />
      </label>
      <label className="product-field">
        <span>Made in / origin</span>
        <input
          className="input"
          value={value.origin}
          onChange={(event) => set('origin', event.target.value)}
          placeholder="Home Kitchen"
        />
      </label>
      <label className="product-field">
        <span>Product type</span>
        <select
          className="select"
          value={value.form}
          onChange={(event) => set('form', event.target.value)}
        >
          <option value="powder">Powder</option>
          <option value="blend">Blend</option>
          <option value="flour">Flour</option>
          <option value="paste">Paste</option>
          <option value="whole">Whole spice</option>
        </select>
      </label>
      <label className="product-field">
        <span>Batch code</span>
        <input
          className="input"
          value={value.batch}
          onChange={(event) => set('batch', event.target.value)}
          placeholder="KKH-26-01"
        />
      </label>
      <label className="product-field">
        <span>Spice level</span>
        <select
          className="select"
          value={value.heat}
          onChange={(event) => set('heat', event.target.value)}
        >
          <option value="1">1 - Mild</option>
          <option value="2">2 - Gentle</option>
          <option value="3">3 - Medium</option>
          <option value="4">4 - Hot</option>
          <option value="5">5 - Fiery</option>
        </select>
      </label>
      <label className="product-field">
        <span>Image URL or store image path</span>
        <input
          className="input"
          type="text"
          value={value.image}
          onChange={(event) => set('image', event.target.value)}
          placeholder="/images/product-photo.jpg"
        />
      </label>
      <label className="product-field product-field-wide">
        <span>Short note shown with the product</span>
        <input
          className="input"
          value={value.flavorNote}
          onChange={(event) => set('flavorNote', event.target.value)}
          placeholder="Warm, fragrant and freshly ground"
        />
      </label>
      <label className="product-field product-field-wide">
        <span>Description</span>
        <textarea
          className="textarea"
          rows="3"
          value={value.description}
          onChange={(event) => set('description', event.target.value)}
          placeholder="Tell customers about this homemade product"
        />
      </label>
      <label className="product-field product-field-wide">
        <span>Good for (separate uses with commas)</span>
        <input
          className="input"
          value={value.uses}
          onChange={(event) => set('uses', event.target.value)}
          placeholder="Curries, marinades, rice dishes"
        />
      </label>
      <label className="product-field product-field-wide">
        <span>Storage instructions</span>
        <input
          className="input"
          value={value.storage}
          onChange={(event) => set('storage', event.target.value)}
          placeholder="Keep sealed in a cool, dry place"
        />
      </label>
      <label className="product-field">
        <span>Product colour</span>
        <input
          className="input"
          type="color"
          value={value.color}
          onChange={(event) => set('color', event.target.value)}
        />
      </label>
      <label className="product-field">
        <span>Availability</span>
        <select
          className="select"
          value={value.inStock ? 'available' : 'unavailable'}
          onChange={(event) => set('inStock', event.target.value === 'available')}
        >
          <option value="available">Available to order</option>
          <option value="unavailable">Out of stock</option>
        </select>
      </label>
    </div>
  );
}

function productPayload(draft) {
  return {
    ...draft,
    price: Number(draft.price),
    heat: Number(draft.heat),
    image: draft.image.trim() || null,
    uses: draft.uses,
  };
}

export default function ProductManager({ products, onRefresh, onToast, onError, storefrontUrl }) {
  const [newProduct, setNewProduct] = useState(EMPTY_PRODUCT);
  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editDraft, setEditDraft] = useState(EMPTY_PRODUCT);
  const [saving, setSaving] = useState(false);

  const visibleProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return products;
    return products.filter((product) =>
      `${product.name} ${product.cat} ${product.origin}`.toLowerCase().includes(query)
    );
  }, [products, search]);

  const handleCreate = async (event) => {
    event.preventDefault();
    if (saving) return;
    setSaving(true);
    try {
      await createProduct(productPayload(newProduct));
      setNewProduct(EMPTY_PRODUCT);
      onToast('Product added to your store.');
      await onRefresh();
    } catch (error) {
      onError(error.message);
    } finally {
      setSaving(false);
    }
  };

  const handleSave = async (id) => {
    if (saving) return;
    setSaving(true);
    try {
      await updateProduct(id, productPayload(editDraft));
      setEditingId(null);
      onToast('Product details saved.');
      await onRefresh();
    } catch (error) {
      onError(error.message);
    } finally {
      setSaving(false);
    }
  };

  const handleAvailability = async (product) => {
    try {
      await updateProduct(product.id, { inStock: product.inStock === false });
      onToast(`${product.name} availability updated.`);
      await onRefresh();
    } catch (error) {
      onError(error.message);
    }
  };

  const handleDelete = async (product) => {
    if (!window.confirm(`Permanently remove "${product.name}" from the store?`)) return;
    try {
      await deleteProduct(product.id);
      onToast(`${product.name} removed from the store.`);
      await onRefresh();
    } catch (error) {
      onError(error.message);
    }
  };

  return (
    <section className="product-manager">
      <div className="product-manager-heading">
        <div>
          <h2>Manage products</h2>
          <p>Add new products, update prices, or mark items as out of stock.</p>
        </div>
        <span className="product-count">{products.length} products</span>
      </div>

      <form className="card product-form" onSubmit={handleCreate}>
        <div className="product-section-heading">
          <h3>Add a product</h3>
          <span>Fields marked * are required</span>
        </div>
        <ProductFields
          value={newProduct}
          onChange={setNewProduct}
        />
        <button type="submit" className="btn product-submit" disabled={saving}>
          {saving ? 'Please wait…' : 'Add product to store'}
        </button>
      </form>

      <div className="product-list-heading">
        <div>
          <h3>Your products</h3>
          <p>Changes here appear on the customer storefront.</p>
        </div>
        <label className="product-search">
          <span className="sr-only">Search products</span>
          <input
            className="input"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search products"
          />
        </label>
      </div>

      {visibleProducts.length === 0 ? (
        <div className="card product-empty">
          {products.length ? 'No products match that search.' : 'No products have been added yet.'}
        </div>
      ) : (
        <div className="product-list">
          {visibleProducts.map((product) => {
            const isEditing = editingId === product.id;
            const imageUrl =
              product.image?.startsWith('/') && storefrontUrl
                ? `${storefrontUrl}${product.image}`
                : product.image;

            return (
              <article className="card product-card" key={product.id}>
                {isEditing ? (
                  <div className="product-edit">
                    <div className="product-section-heading">
                      <h3>Edit {product.name}</h3>
                    </div>
                    <ProductFields
                      value={editDraft}
                      onChange={setEditDraft}
                    />
                    <div className="product-actions">
                      <button
                        type="button"
                        className="btn"
                        disabled={saving}
                        onClick={() => handleSave(product.id)}
                      >
                        {saving ? 'Saving…' : 'Save changes'}
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline"
                        disabled={saving}
                        onClick={() => setEditingId(null)}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="product-summary">
                      {imageUrl ? (
                        <img className="product-thumbnail" src={imageUrl} alt="" />
                      ) : (
                        <div className="product-thumbnail product-thumbnail-empty" aria-hidden="true">
                          K
                        </div>
                      )}
                      <div className="product-summary-info">
                        <div className="product-title-line">
                          <h3>{product.name}</h3>
                          <span
                            className={`badge ${product.inStock === false ? 'badge-out' : 'badge-in'}`}
                          >
                            {product.inStock === false ? 'Out of stock' : 'Available'}
                          </span>
                        </div>
                        <p>{product.cat} · {product.origin || 'Home Kitchen'}</p>
                        <strong className="product-price">{fmt(product.price)} / 250g</strong>
                      </div>
                    </div>
                    <div className="product-actions">
                      <button
                        type="button"
                        className="btn btn-outline"
                        onClick={() => {
                          setEditingId(product.id);
                          setEditDraft(toDraft(product));
                        }}
                      >
                        Edit details
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline"
                        onClick={() => handleAvailability(product)}
                      >
                        {product.inStock === false ? 'Mark available' : 'Mark out of stock'}
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger"
                        onClick={() => handleDelete(product)}
                      >
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
