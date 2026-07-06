FROM node:20-alpine AS base

# Install necessary libraries and enable corepack
RUN apk add --no-cache libc6-compat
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

# Accept build argument for Next.js
ARG NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL

# Build the web application (and its shared dependencies)
RUN pnpm --filter @task/web build

# ==========================================
# Runner Stage
# ==========================================
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production
ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

# Copy the standalone output
COPY --from=builder /app/apps/web/.next/standalone ./
COPY --from=builder /app/apps/web/.next/static ./apps/web/.next/static
COPY --from=builder /app/apps/web/public ./apps/web/public

EXPOSE 3000

CMD ["node", "apps/web/server.js"]
