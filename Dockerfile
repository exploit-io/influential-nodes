# Stage 1: Build the Vite React application
FROM node:20-alpine AS builder

WORKDIR /app

# Install dependencies cleanly using package manifest
COPY package.json package-lock.json* ./
RUN npm install

# Copy application source and Docker config files (bundled for in-app ZIP export)
COPY . .

# Build production static bundle into /app/dist
RUN npm run build

# Stage 2: Serve static bundle via lightweight Nginx
FROM nginx:1.27-alpine AS runner

# Remove default Nginx configuration and install custom SPA config
RUN rm -f /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy compiled static assets from builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1:80/ || exit 1

CMD ["nginx", "-g", "daemon off;"]
