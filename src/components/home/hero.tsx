import Image from "next/image";
import { Product } from "@/generated/prisma";
import { decimalToMoney } from "@/lib/utils";
import { AddToCart } from "../cart/add-to-cart";
import { Button } from "../ui/button";

type Props = {
    product?: Product;
}

export const Hero = ({ product }: Props) => {
    return (
        <section className="bg-brand text-brand-foreground">
            <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-6 pb-14 sm:px-6 md:grid-cols-2 lg:pt-10 lg:pb-20">
                <div>
                    <h1 className="font-display text-6xl leading-[0.95] text-balance sm:text-7xl lg:text-8xl">
                        Cabe tudo no X-Tudo
                    </h1>
                    <p className="mt-5 max-w-md text-lg text-brand-foreground/90">
                        Ovo, bacon, queijo e hambúrguer no mesmo pão. Se for muito, o cardápio tem outros.
                    </p>
                    <div className="mt-8 flex flex-wrap items-center gap-3">
                        {product && (
                            <AddToCart
                                product={product}
                                label={`Adicionar por ${decimalToMoney(product.price)}`}
                            />
                        )}
                        <Button asChild size="lg" variant="outline-brand">
                            <a href="#cardapio">Ver cardápio</a>
                        </Button>
                    </div>
                </div>

                {product && (
                    <Image
                        src={product.image}
                        alt="X-Tudo com ovo frito, bacon, queijo, tomate e alface"
                        width={1200}
                        height={1050}
                        priority
                        sizes="(min-width: 1152px) 540px, (min-width: 768px) 50vw, 100vw"
                        className="aspect-[8/7] w-full rounded-t-[7rem] rounded-b-3xl object-cover lg:rounded-t-[11rem]"
                    />
                )}
            </div>
        </section>
    );
}
