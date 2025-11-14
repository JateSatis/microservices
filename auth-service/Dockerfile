# auth-service/Dockerfile
FROM node:20-bookworm AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

RUN mkdir -p prisma
COPY ./prisma/schema.prisma ./prisma/schema.prisma

RUN npx prisma generate

COPY . .
RUN npm run build

# ---
FROM node:20-bookworm

WORKDIR /app

ENV NODE_ENV=production

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/prisma ./prisma

EXPOSE 3001

CMD ["node", "dist/server.js"]

