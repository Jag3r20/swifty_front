# Install dependencies only when needed
FROM node:22-alpine AS deps
WORKDIR /app

# Install dependencies based on the preferred lockfile
COPY package.json package-lock.json* ./
RUN npm install

# Rebuild the source code only when needed
FROM node:22-alpine AS builder
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Build the Nuxt app
RUN npm run build

# Development image for hot reload
FROM node:22-alpine AS dev
WORKDIR /app

# Copy package files and install dependencies
COPY package.json package-lock.json* ./
RUN npm install

# Copy source code
COPY . .

# Expose port (default Nuxt port)
EXPOSE 3000

# Start the Nuxt dev server with hot reload
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]

# Production image, copy all the files and run the server
FROM node:22-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production

# Copy built app and node_modules
COPY --from=builder /app/.output ./.output
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

# Expose port (default Nuxt port)
EXPOSE 3000

# Start the Nuxt server
CMD ["node", ".output/server/index.mjs"]