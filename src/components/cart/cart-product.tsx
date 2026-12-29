"use client"

import { decimalToMoney } from "@/lib/utils";
import { useProducts } from "@/stores/products";
import { CartItem } from "@/types/cart-item";
import Image from "next/image";
import { QuantityStepper } from "./quantity-stepper";

type Props = {
    data: CartItem;
}

export const CartProduct = ({ data }: Props) => {
    const product = useProducts(state => state.products.find(item => item.id === data.productId));
    if (!product) return null;

    return (
        <li className="flex items-center gap-3">
            <Image
                src={product.image}
                alt=""
                width={1200}
                height={1050}
                sizes="64px"
                className="aspect-[8/7] w-16 shrink-0 rounded-t-2xl rounded-b-md bg-secondary object-cover"
            />
            <div className="min-w-0 flex-1">
                <div className="leading-tight font-medium">{product.name}</div>
                <div className="text-sm text-muted-foreground tabular-nums">{decimalToMoney(product.price)}</div>
            </div>
            <QuantityStepper productId={product.id} name={product.name} quantity={data.quantity} />
        </li>
    );
}
