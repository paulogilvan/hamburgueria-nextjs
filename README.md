# Hamburgueria

Site de hamburgueria com cardápio e carrinho, em Next.js, Prisma e PostgreSQL.

## Rodar com Docker

Com o Docker Desktop aberto, na pasta do projeto:

```bash
docker compose up --build --watch
```

Abra http://localhost:3000. As tabelas e o cardápio são criados sozinhos.

| Para | Comando |
|---|---|
| Parar | `Ctrl + C`, depois `docker compose down` |
| Ver o que está rodando | `docker compose ps` |
| Ver mensagens do site | `docker compose logs app` |
| Apagar o banco e começar do zero | `docker compose down -v` |

O cardápio fica em `prisma/seed.ts` e é regravado (produtos 1 a 6) toda vez que o site liga.

## Rodar o site fora do Docker

```bash
docker compose up -d db
cp .env.example .env
npm install
npx prisma generate
npx prisma migrate deploy
npx prisma db seed
npm run dev
```
