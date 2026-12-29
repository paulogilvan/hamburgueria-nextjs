# Imagem de desenvolvimento
FROM node:22-bookworm-slim

# O Prisma precisa do OpenSSL
RUN apt-get update \
    && apt-get install -y --no-install-recommends openssl ca-certificates \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npx prisma generate

EXPOSE 3000

# Cria as tabelas, cadastra o cardápio e liga o site
CMD ["sh", "-c", "npx prisma migrate deploy && npx prisma db seed && exec npx next dev -H 0.0.0.0"]
