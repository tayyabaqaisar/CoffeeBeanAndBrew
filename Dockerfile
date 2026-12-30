# ── Stage 1: Build optimized static bundle ────────────────────────────────────
FROM node:22-alpine AS builder

WORKDIR /app

# Install dependencies first for efficient layer caching
COPY package.json package-lock.json* ./
RUN if [ -f package-lock.json ]; then npm ci; else npm install; fi

# Copy source and build production bundle
COPY . .
RUN npm run build

# ── Stage 2: Hardened non-root Nginx runtime ──────────────────────────────────
FROM nginx:1.27-alpine AS runtime

LABEL org.opencontainers.image.title="Coffee Bean & Brew" \
      org.opencontainers.image.description="Specialty coffee storefront & DevOps reference app" \
      org.opencontainers.image.source="https://github.com/tayyabaqaisar/CoffeeBeanAndBrew"

# Copy custom Nginx configuration (port 8080, SPA routing, /healthz, /readyz)
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf

# Copy compiled React/Vite bundle
COPY --from=builder /app/dist /usr/share/nginx/html

# Ensure writable paths for non-root nginx user (UID 101)
RUN mkdir -p /var/cache/nginx /var/run /tmp/nginx && \
    chown -R nginx:nginx /var/cache/nginx /var/run /tmp/nginx /usr/share/nginx/html /etc/nginx/conf.d && \
    sed -i 's|/var/run/nginx.pid|/tmp/nginx/nginx.pid|g' /etc/nginx/nginx.conf && \
    sed -i '/^user /d' /etc/nginx/nginx.conf

USER nginx

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1:8080/healthz || exit 1

CMD ["nginx", "-g", "daemon off;"]
