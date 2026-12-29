import { CartItem } from "@/types/cart-item"
import { create } from "zustand";
import { persist } from "zustand/middleware";

type Store = {
    open: boolean;
    setOpen: (open: boolean) => void;
    items: CartItem[];
    addItem: (item: CartItem) => void;
    removeItem: (productId: number) => void;    
}

export const useCart = create<Store>()(persist((set) => ({
    open: false,
    items: [],
    setOpen: (open) => set({ open }),
    addItem: (item) => set(state => {
        const exists = state.items.some(i => i.productId === item.productId);
        if (!exists) return { items: [...state.items, item] };

        return {
            items: state.items.map(i => i.productId === item.productId
                ? { ...i, quantity: i.quantity + item.quantity }
                : i
            )
        };
    }),
    removeItem: (productId) => set(state => ({
        items: state.items.filter(item => item.productId !== productId)
    }))
}), {
    name: "hamburgueria-carrinho",
    partialize: ({ items }) => ({ items }),
    skipHydration: true
}))
