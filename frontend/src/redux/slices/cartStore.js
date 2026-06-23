import { create } from "zustand";
import { persist } from "zustand/middleware";
const useCartStore = create()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item, qty = 1) => set((state) => {
        const existing = state.items.find((i) => i.productId === item.productId);
        if (existing) {
          return { items: state.items.map((i) => i.productId === item.productId ? { ...i, quantity: Math.min(i.quantity + qty, i.stock) } : i) };
        }
        return { items: [...state.items, { ...item, quantity: qty }] };
      }),
      removeItem: (productId) => set((state) => ({ items: state.items.filter((i) => i.productId !== productId) })),
      updateQuantity: (productId, quantity) => set((state) => ({
        items: state.items.map((i) => i.productId === productId ? { ...i, quantity: Math.max(1, Math.min(quantity, i.stock)) } : i)
      })),
      clearCart: () => set({ items: [] }),
      totalItems: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
      subtotal: () => get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),
      gstTotal: () => get().items.reduce((sum, i) => sum + i.price * i.quantity * i.gstRate / 100, 0),
      grandTotal: () => get().subtotal() + get().gstTotal()
    }),
    { name: "medprocure-cart" }
  )
);
export {
  useCartStore
};
