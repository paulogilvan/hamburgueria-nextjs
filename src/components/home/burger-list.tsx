"use client"

import { Product } from "@/generated/prisma";
import { BurgerItem } from "./burger-item";
import { useProducts } from "@/stores/products";
import { useEffect } from "react";

type Props = {
    burgers: Product[];
}

export const BurgerList = ({ burgers }: Props) => {
    const setProducts = useProducts(state => state.setProducts);
    useEffect(() => setProducts(burgers), [burgers, setProducts]);

    if (burgers.length === 0) {
        return <p>Nenhum hambúrguer no cardápio ainda. Rode o seed do banco para cadastrar os primeiros.</p>;
    }

    return (
        <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2 sm:gap-y-12 lg:grid-cols-3">
            {burgers.map(item => (
                <BurgerItem key={item.id} data={item} />
            ))}
        </ul>
    );
}
