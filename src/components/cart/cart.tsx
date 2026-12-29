"use client"

import { X } from "lucide-react";
import { useCart } from "@/stores/cart";
import { Button } from "../ui/button";
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerTitle } from "../ui/drawer";
import { useEffect } from "react";
import { CartEmpty } from "./cart-empty";
import { CartList } from "./cart-list";

export const Cart = () => {
  const cart = useCart();

  // Lê o carrinho salvo só no navegador, para o HTML do servidor não divergir.
  useEffect(() => { useCart.persist.rehydrate(); }, []);

  return (
    <Drawer
        direction="right"
        open={cart.open}
        onOpenChange={cart.setOpen}
    >
        <DrawerContent className="data-[vaul-drawer-direction=right]:w-[92%]">
            <div className="flex items-center justify-between py-3 pr-3 pl-5">
                <DrawerTitle className="font-display text-2xl font-normal">Carrinho</DrawerTitle>
                <DrawerClose asChild>
                    <Button size="icon" variant="ghost" aria-label="Fechar carrinho"><X /></Button>
                </DrawerClose>
            </div>
            <DrawerDescription className="sr-only">Itens do seu pedido e valor total</DrawerDescription>
            {cart.items.length === 0 ? <CartEmpty /> : <CartList />}
        </DrawerContent>
    </Drawer>
  );
}
