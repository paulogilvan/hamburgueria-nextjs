"use client"

import { ShoppingBag } from "lucide-react";
import { useCart } from "@/stores/cart";
import { Button } from "../ui/button";

export const CartButton = () => {
    const setOpen = useCart(state => state.setOpen);
    const count = useCart(state => state.items.reduce((sum, item) => sum + item.quantity, 0));

    return (
        <Button
            size="lg"
            className="px-4"
            aria-label={`Carrinho, ${count} ${count === 1 ? "item" : "itens"}`}
            onClick={() => setOpen(true)}
        >
            <ShoppingBag />
            <span className="max-sm:hidden">Carrinho</span>
            {count > 0 && <span className="font-bold tabular-nums">{count}</span>}
        </Button>
    );
}
