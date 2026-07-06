FROM node:20-alpine AS base

RUN apk add --no-cache libc6-compat openssl
RUN corepack enable && corepack prepare pnpm@latest --activate

# ==========================================
# Builder Stage
# ==========================================
FROM base AS builder
WORKDIR /app

# Copy the entire monorepo
COPY . .

# Install all dependencies
ENV CI=true
RUN pnpm install --frozen-lockfile

# Generate Prisma Client
RUN pnpm --filter @task/api exec prisma generate

# Build the API using esbuild (bundles into single file, handles path aliases)
RUN npx esbuild@latest apps/api/src/index.ts --bundle --platform=node --target=node20 --packages=external --outfile=apps/api/dist/index.js

# ==========================================
# Runner Stage
# ==========================================
FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production

# Copy only what's needed to run: built dist, node_modules, prisma client
COPY --from=builder /app/apps/api/dist ./apps/api/dist
COPY --from=builder /app/apps/api/node_modules ./apps/api/node_modules
COPY --from=builder /app/apps/api/prisma ./apps/api/prisma
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/packages ./packages

EXPOSE 3001

CMD ["node", "apps/api/dist/index.js"]
