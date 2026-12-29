# Hamburgueria

Site de hamburgueria com cardápio e carrinho de compras, feito em Next.js, Prisma e PostgreSQL.

![Página inicial da Hamburgueria, com o X-Tudo em destaque, o cardápio com seis hambúrgueres e o rodapé](docs/hamburgueria.jpg)

## O que o site faz

- Mostra o cardápio com foto, ingredientes e preço, direto do banco de dados
- Adiciona, aumenta, diminui e remove lanches no próprio cardápio ou no carrinho
- Calcula subtotal, frete e total
- Mantém o carrinho salvo no navegador, mesmo ao recarregar a página
- Funciona no celular, no tablet e no computador

**Ainda não implementado:** os botões "Login / Cadastro" e "Finalizar compra" ainda não têm ação. As tabelas de usuários e pedidos já existem no banco.

## Tecnologias

- [Next.js 15](https://nextjs.org) com React 19 e TypeScript
- [Tailwind CSS 4](https://tailwindcss.com) e componentes no padrão [shadcn/ui](https://ui.shadcn.com)
- [Prisma 6](https://www.prisma.io) e PostgreSQL 17
- [Zustand](https://zustand.docs.pmnd.rs) para o carrinho
- Docker e Docker Compose para o ambiente de desenvolvimento

## Rodar com Docker

Você só precisa do [Docker Desktop](https://www.docker.com/products/docker-desktop/) aberto. Na pasta do projeto:

```bash
docker compose up --build --watch
```

Quando aparecer `Ready`, abra http://localhost:3000. As tabelas e o cardápio são criados sozinhos, e não é preciso ter um `.env`. O que você salvar em `src` aparece no site sem reiniciar.

| Para | Comando |
|---|---|
| Parar | `Ctrl + C`, depois `docker compose down` |
| Ver o que está rodando | `docker compose ps` |
| Ver mensagens do site | `docker compose logs app` |
| Apagar o banco e começar do zero | `docker compose down -v` |

## Rodar o site fora do Docker

É preciso ter o Node.js 22. O banco continua no Docker, na porta 5433:

```bash
docker compose up -d db
cp .env.example .env
npm install
npx prisma generate
npx prisma migrate deploy
npx prisma db seed
npm run dev
```

## Onde mudar cada coisa

| O quê | Arquivo |
|---|---|
| Lanches, preços, ingredientes e fotos | `prisma/seed.ts` |
| Endereço, horário e contatos do rodapé | `src/config/site.ts` |
| Cores e fontes | `src/app/globals.css` |
| Valor do frete | `src/components/cart/cart-list.tsx` |
| Título e descrição da página | `src/app/layout.tsx` |

Os produtos de 1 a 6 são regravados com o conteúdo de `prisma/seed.ts` toda vez que o site liga pelo Docker.

## Antes de publicar

- O Docker deste projeto é só para desenvolvimento: a senha do banco é de exemplo.
- `npm run build` precisa do site rodando, porque a página inicial busca o cardápio na própria API.
- O endereço, os horários e os contatos do rodapé são exemplos.

## Créditos

Fotos do [Unsplash](https://unsplash.com). O link de cada uma está em `prisma/seed.ts`.
