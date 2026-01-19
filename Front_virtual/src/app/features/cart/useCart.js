import { create } from "zustand";

const STORAGE_KEY = "tienda_cart";

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCart(items) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export const useCart = create((set, get) => ({
  items: loadCart(), // [{ id, title, price, qty, image }]

  addItem: (product, qty = 1) => {
    const items = [...get().items];
    const idx = items.findIndex((i) => i.id === product.id);

    if (idx >= 0) {
      items[idx] = { ...items[idx], qty: items[idx].qty + qty };
    } else {
      items.push({ ...product, qty });
    }

    saveCart(items);
    set({ items });
  },

  removeItem: (id) => {
    const items = get().items.filter((i) => i.id !== id);
    saveCart(items);
    set({ items });
  },

  setQty: (id, qty) => {
    const items = get().items.map((i) =>
      i.id === id ? { ...i, qty: Math.max(1, qty) } : i
    );
    saveCart(items);
    set({ items });
  },

  clear: () => {
    saveCart([]);
    set({ items: [] });
  },

  count: () => get().items.reduce((acc, i) => acc + i.qty, 0),

  total: () => get().items.reduce((sum, i) => sum + i.price * i.qty, 0),
}));
