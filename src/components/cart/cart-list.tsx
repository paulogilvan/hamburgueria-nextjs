"use client"

import { useCart } from "@/stores/cart";
import { Button } from "../ui/button"
import { useProducts } from "@/stores/products";
import { CartProduct } from "./cart-product";
import { decimalToMoney } from "@/lib/utils";

const SHIPPING_COST = 10;

export const CartList = () => {
    const items = useCart(state => state.items);
    const products = useProducts(state => state.products);

    const subtotal = items.reduce((sum, item) => {
        const product = products.find(p => p.id === item.productId);
        return product ? sum + item.quantity * parseFloat(product.price.toString()) : sum;
    }, 0);

    return (
        <>
            <ul className="flex flex-1 flex-col gap-5 overflow-y-auto overscroll-contain px-5 py-4">
                {items.map(item => (
                    <CartProduct key={item.productId} data={item} />
                ))}
            </ul>
            <div className="border-t p-5">
                <dl className="mb-5 grid grid-cols-[1fr_auto] gap-y-1 tabular-nums">
                    <dt>Subtotal</dt>
                    <dd className="text-right">{decimalToMoney(subtotal)}</dd>
                    <dt>Frete</dt>
                    <dd className="text-right">{decimalToMoney(SHIPPING_COST)}</dd>
                    <dt className="mt-2 text-lg font-bold">Total</dt>
                    <dd className="mt-2 text-right text-lg font-bold">{decimalToMoney(subtotal + SHIPPING_COST)}</dd>
                </dl>
                {/* TODO: ligar ao fluxo de pedido */}
                <Button size="lg" className="w-full">Finalizar compra</Button>
            </div>
        </>
    )
}
