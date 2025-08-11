# Stage 1: build
FROM node:20-alpine AS builder
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

COPY package*.json ./
RUN npm ci

COPY . .

# Add this line to generate Prisma client for Linux Alpine
RUN npx prisma generate

RUN npm run build:no-lint

# Stage 2: production
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production

COPY package*.json ./
RUN npm ci --production

COPY --from=builder /app/.next .next
COPY --from=builder /app/public ./public

# Important: do NOT copy node_modules from builder, reinstall production only in runner
# COPY --from=builder /app/node_modules ./node_modules  <-- REMOVE THIS LINE

COPY --from=builder /app/package.json ./

EXPOSE 3000
CMD ["npm", "start"]
