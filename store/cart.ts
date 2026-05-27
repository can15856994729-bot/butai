import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { CartItem } from "@/types";

/* ─────────────────────────────────────────────
   BUTAI · Cart Store (Zustand + localStorage)
───────────────────────────────────────────── */

interface CartStore {
  /* State */
  items: CartItem[];
  isOpen: boolean;

  /* Actions */
  addItem: (item: CartItem) => void;
  removeItem: (productId: string, variantId: string) => void;
  updateQuantity: (productId: string, variantId: string, qty: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;

  /* Computed helpers */
  getTotal: () => number;
  getSubtotal: () => number;
  getItemCount: () => number;
  getItem: (productId: string, variantId: string) => CartItem | undefined;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      /* ── State ── */
      items: [],
      isOpen: false,

      /* ── Actions ── */
      addItem: (newItem) => {
        const { items } = get();
        const key = `${newItem.productId}-${newItem.variantId}`;
        const existing = items.find(
          (i) => `${i.productId}-${i.variantId}` === key
        );

        if (existing) {
          set({
            items: items.map((i) =>
              `${i.productId}-${i.variantId}` === key
                ? { ...i, quantity: i.quantity + newItem.quantity }
                : i
            ),
          });
        } else {
          set({ items: [...items, newItem] });
        }
      },

      removeItem: (productId, variantId) => {
        set({
          items: get().items.filter(
            (i) => !(i.productId === productId && i.variantId === variantId)
          ),
        });
      },

      updateQuantity: (productId, variantId, qty) => {
        if (qty < 1) {
          get().removeItem(productId, variantId);
          return;
        }
        set({
          items: get().items.map((i) =>
            i.productId === productId && i.variantId === variantId
              ? { ...i, quantity: qty }
              : i
          ),
        });
      },

      clearCart: () => set({ items: [] }),

      openCart:   () => set({ isOpen: true }),
      closeCart:  () => set({ isOpen: false }),
      toggleCart: () => set((s) => ({ isOpen: !s.isOpen })),

      /* ── Computed ── */
      getSubtotal: () =>
        get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),

      getTotal: () => get().getSubtotal(), // extend later: + shipping - discount

      getItemCount: () =>
        get().items.reduce((sum, i) => sum + i.quantity, 0),

      getItem: (productId, variantId) =>
        get().items.find(
          (i) => i.productId === productId && i.variantId === variantId
        ),
    }),
    {
      name: "butai-cart",
      storage: createJSONStorage(() => localStorage),
      /* Only persist items — don't persist drawer open state */
      partialize: (state) => ({ items: state.items }),
    }
  )
);
