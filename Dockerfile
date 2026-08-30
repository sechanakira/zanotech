# Stage 1: Build
FROM node:20-alpine AS builder

WORKDIR /app

# Public site origin — baked into the statically-generated pages, sitemap.xml,
# robots.txt and Open Graph tags at build time. Override with:
#   docker build --build-arg NEXT_PUBLIC_SITE_URL=https://example.com .
ARG NEXT_PUBLIC_SITE_URL=https://zanotech.io
ENV NEXT_PUBLIC_SITE_URL=${NEXT_PUBLIC_SITE_URL}

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

# Stage 2: Run with Node.js standalone server
FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

# Create a non-root user
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

# Copy standalone server and static assets
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public

USER nextjs

EXPOSE 3000

CMD ["node", "server.js"]
