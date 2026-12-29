"use client"

import { useCart } from "@/stores/cart";
import { Button } from "../ui/button";

export const CartEmpty = () => {
    const setOpen = useCart(state => state.setOpen);

    return (
        <div className="flex flex-1 flex-col items-center justify-center p-6 text-center">
            <p className="font-display text-2xl">Seu carrinho está vazio</p>
            <p className="mt-1 mb-6 text-muted-foreground">Escolha um hambúrguer para começar o pedido.</p>
            <Button asChild size="lg">
                <a href="#cardapio" onClick={() => setOpen(false)}>Ver cardápio</a>
            </Button>
        </div>
    );
}
