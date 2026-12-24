import { useLocation } from 'react-router-dom';
import { supabase } from '../services/supabase';
import { applyOverrides } from '../services/catalog';
import PropTypes from 'prop-types';
import { useState, useEffect, useRef } from 'react';
import { CartContext } from './cart';
import { products as defaults } from '../constants/products';

const CART_STORAGE_KEY = 'nammalvar_cart';

async function loadCatalog() {
  if (!supabase) return defaults;
  const { data, error } = await supabase.from('catalog_overrides')
    .select('kind,item_key,price_inr,available').abortSignal(AbortSignal.timeout(5000));
  if (error) throw error;
  return applyOverrides(defaults, data);
}

export const CartProvider = ({ children }) => {
  const { pathname } = useLocation();
  const [products, setProducts] = useState(defaults);
  const [notice, setNotice] = useState('');
  const request = useRef(0);
  useEffect(() => {
    const current = ++request.current;
    if (!supabase || !['/cart', '/products'].includes(pathname.toLowerCase().replace(/\/+$/, ''))) return;
    let active = true;
    async function refresh() {
      try {
        const catalog = await loadCatalog();
        if (active && current === request.current) {
          setProducts(catalog);
          setNotice('');
        }
      } catch {
        if (active && current === request.current) setNotice('Live updates unavailable. Call to confirm prices and availability.');
      }
    }
    refresh();
    return () => { active = false; };
  }, [pathname]);

  const [savedItems, setCartItems] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || '[]');
      if (!Array.isArray(saved)) return [];
      return saved.flatMap(item => {
        const product = defaults.find(p => p.id === item?.productId);
        // The original herbal products were sold with a "Standard" label.
        const oldSizes = { hsp001: '200ml', hsp002: '100g' };
        const size = item?.size === 'Standard' ? oldSizes[item.productId] : item?.size;
        const pack = product?.quantities.find(q => q.size === size);
        if (!pack || !Number.isInteger(item.quantity) || item.quantity < 1) return [];
        return [makeItem(product, pack, Math.min(item.quantity, 999))];
      });
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(savedItems));
    } catch (error) {
      console.error('Could not save cart', error);
    }
  }, [savedItems]);

  // Keep temporarily unavailable packs in storage without charging for them.
  const resolveItems = catalog => savedItems.flatMap(item => {
    const product = catalog.find(p => p.id === item.productId);
    const pack = product?.quantities.find(q => q.id === item.cartItemId);
    return product?.isAvailable && pack?.available ? [makeItem(product, pack, item.quantity)] : [];
  });
  const cartItems = resolveItems(products);

  async function checkOrder() {
    const current = ++request.current;
    const latest = await loadCatalog();
    if (current !== request.current) return [];
    setProducts(latest);
    setNotice('');
    return resolveItems(latest);
  }

  function makeItem(product, pack, quantity) {
    return {
      cartItemId: pack.id,
      productId: product.id,
      productName: product.name,
      productImage: product.image,
      size: pack.size,
      price: pack.price,
      quantity,
    };
  }

  const addToCart = (product, pack) => {
    setCartItems(items => items.some(item => item.cartItemId === pack.id)
      ? items.map(item => item.cartItemId === pack.id
        ? { ...item, quantity: Math.min(999, item.quantity + 1) }
        : item)
      : [...items, makeItem(product, pack, 1)]);
  };

  const removeFromCart = (cartItemId) => {
    setCartItems(items => items.filter(item => item.cartItemId !== cartItemId));
  };

  const updateQuantity = (cartItemId, newQuantity) => {
    // Validate quantity
    if (typeof newQuantity !== 'number' || isNaN(newQuantity)) {
      console.error('Invalid quantity provided');
      return;
    }

    const qty = Math.max(0, Math.min(999, Math.floor(newQuantity)));

    if (qty <= 0) {
      removeFromCart(cartItemId);
    } else {
      setCartItems(items => items.map(item =>
        item.cartItemId === cartItemId
          ? { ...item, quantity: qty }
          : item
      ));
    }
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const getTotalPrice = () => cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <CartContext.Provider value={{
      products,
      notice,
      unavailable: savedItems.length > cartItems.length,
      cartItems,
      checkOrder,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      getTotalItems,
      getTotalPrice,
    }}>
      {children}
    </CartContext.Provider>
  );
};

CartProvider.propTypes = { children: PropTypes.node.isRequired };
