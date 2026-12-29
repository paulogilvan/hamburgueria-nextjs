import Link from "next/link";
import { User } from "lucide-react";
import { Button } from "../ui/button";
import { CartButton } from "../cart/cart-button";

export const Header = () => {
    return (
        <header className="sticky top-0 z-40 bg-brand text-brand-foreground">
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
                <Link href="/" className="rounded-md font-display text-2xl outline-none focus-visible:ring-[3px] focus-visible:ring-white sm:text-3xl">
                    Hamburgueria
                </Link>
                <div className="flex gap-2">
                    {/* TODO: ligar à página de login */}
                    <Button size="lg" variant="outline-brand" className="px-3 sm:px-5" aria-label="Login / Cadastro">
                        <User />
                        <span className="max-sm:hidden">Login / Cadastro</span>
                    </Button>
                    <CartButton />
                </div>
            </div>
        </header>
    );
}
