import { create } from "zustand";

export const useCartStore = create((set, get) => ({
    items: [],

    addToCart: (product, qty = 1) => {
        set((state) => {
            const existing = state.items.find((i) => i.id === product.id);
            if (existing) {
                return {
                    items: state.items.map((i) =>
                        i.id === product.id ? { ...i, qty: i.qty + qty } : i
                    ),
                };
            }
            return { items: [...state.items, { ...product, qty }] };
        });
    },

    increment: (id, product) => {
        set((state) => ({
            items: state.items.map((i) =>
                i.id === id ? { ...i, qty: i.qty + 1 } : i
            ),
        }));
    },

    decrement: (id) => {
        set((state) => ({
            items: state.items
                .map((i) => (i.id === id ? { ...i, qty: i.qty - 1 } : i))
                .filter((i) => i.qty > 0),
        }));
    },

    getQty: (id) => {
        const item = get().items.find((i) => i.id === id);
        return item ? item.qty : 0;
    },

    totalItems: () => get().items.reduce((sum, i) => sum + i.qty, 0),
    totalPrice: () =>
        get().items.reduce((sum, i) => sum + i.qty * i.price, 0),
}));
