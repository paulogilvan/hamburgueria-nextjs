"use client"

import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/stores/cart";
import { Button } from "../ui/button";

type Props = {
    productId: number;
    name: string;
    quantity: number;
}

export const QuantityStepper = ({ productId, name, quantity }: Props) => {
    const addItem = useCart(state => state.addItem);
    const removeItem = useCart(state => state.removeItem);

    const handleMinusClick = () => {
        if (quantity <= 1) removeItem(productId);
        else addItem({ productId, quantity: -1 });
    }

    return (
        <div className="inline-flex items-center rounded-full bg-secondary text-secondary-foreground">
            <Button
                size="icon"
                variant="ghost"
                aria-label={quantity <= 1 ? `Remover ${name}` : `Diminuir ${name}`}
                onClick={handleMinusClick}
            >
                {quantity <= 1 ? <Trash2 /> : <Minus />}
            </Button>
            <span aria-live="polite" className="min-w-6 text-center font-bold tabular-nums">{quantity}</span>
            <Button
                size="icon"
                variant="ghost"
                aria-label={`Aumentar ${name}`}
                onClick={() => addItem({ productId, quantity: 1 })}
            >
                <Plus />
            </Button>
        </div>
    );
}
