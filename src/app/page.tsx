import { BurgerList } from "@/components/home/burger-list";
import { Hero } from "@/components/home/hero";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Product } from "@/generated/prisma";
import { api } from "@/lib/axios";

export default async function Page() {
  const burgerReq = await api.get("/burgers");
  const burgers: Product[] = burgerReq.data.burgers ?? [];
  const featured = burgers.find(item => item.name === "X-Tudo");

  return (
    <>
      <Header />
      <main>
        <Hero product={featured} />
        <section id="cardapio" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
          <h2 className="mb-8 font-display text-4xl lg:mb-12 lg:text-5xl">Cardápio</h2>
          <BurgerList burgers={burgers} />
        </section>
      </main>
      <Footer />
    </>
  );
}
