"use client"

import { useEffect, useRef } from "react";
import { Product } from "@/generated/prisma";
import { useCart } from "@/stores/cart";
import { Button } from "../ui/button";
import { QuantityStepper } from "./quantity-stepper";

type Props = {
    product: Product;
    label?: string;
}

// Mostra "Adicionar" e, depois do clique, vira o controle de quantidade no mesmo lugar.
export const AddToCart = ({ product, label = "Adicionar" }: Props) => {
    const addItem = useCart(state => state.addItem);
    const quantity = useCart(state => state.items.find(i => i.productId === product.id)?.quantity ?? 0);

    // Ao trocar de botão, devolve o foco para quem navega pelo teclado.
    const wrapper = useRef<HTMLDivElement>(null);
    const keepFocus = useRef(false);
    useEffect(() => {
        if (!keepFocus.current) return;
        keepFocus.current = false;
        wrapper.current?.querySelector<HTMLButtonElement>("button:last-of-type")?.focus();
    }, [quantity]);

    return (
        <div
            ref={wrapper}
            onClickCapture={() => { keepFocus.current = quantity <= 1; }}
        >
            {quantity === 0 ? (
                <Button
                    size="lg"
                    aria-label={`${label}: ${product.name}`}
                    onClick={() => addItem({ productId: product.id, quantity: 1 })}
                >
                    {label}
                </Button>
            ) : (
                <QuantityStepper productId={product.id} name={product.name} quantity={quantity} />
            )}
        </div>
    );
}
