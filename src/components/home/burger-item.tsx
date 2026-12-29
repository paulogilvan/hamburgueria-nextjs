import { Product } from "@/generated/prisma";
import Image from "next/image";
import { decimalToMoney } from "@/lib/utils";
import { AddToCart } from "../cart/add-to-cart";

type Props = {
    data: Product;
}

export const BurgerItem = ({ data }: Props) => {
    return (
        <li className="flex gap-4 sm:flex-col">
            {/* Topo bem arredondado e base reta: a silhueta de um pão. */}
            <Image
                src={data.image}
                alt=""
                width={1200}
                height={1050}
                sizes="(min-width: 1024px) 352px, (min-width: 640px) 50vw, 128px"
                className="aspect-[8/7] w-32 shrink-0 self-start rounded-t-[2.5rem] rounded-b-xl bg-secondary object-cover sm:w-full sm:rounded-t-[6rem] sm:rounded-b-3xl"
            />
            <div className="flex min-w-0 flex-1 flex-col">
                <h3 className="font-display text-2xl leading-tight tracking-wide">{data.name}</h3>
                <p className="mt-1 mb-3 text-[0.9375rem] text-muted-foreground">{data.ingredients}</p>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-x-1 gap-y-2">
                    <span className="font-bold tabular-nums sm:text-lg">{decimalToMoney(data.price)}</span>
                    <AddToCart product={data} />
                </div>
            </div>
        </li>
    );
}
