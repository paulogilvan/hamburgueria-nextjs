import type { Metadata } from "next";
import "@fontsource-variable/onest";
import "@fontsource/bagel-fat-one";
import "./globals.css";
import { Cart } from "@/components/cart/cart";

const title = "Hamburgueria";
const description = "Escolha seu hambúrguer, veja o que vai em cada um e monte seu pedido.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000"),
  title,
  description,
  openGraph: { title, description, locale: "pt_BR", type: "website" }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="antialiased">
        {children}
        <Cart />
      </body>
    </html>
  );
}
