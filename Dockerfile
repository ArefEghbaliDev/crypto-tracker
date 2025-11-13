# --- STAGE 1: Dependency Installation (deps) ---
# Use Node 22 Alpine for a lightweight base
FROM node:22-alpine AS deps

# Install necessary utilities for Alpine
RUN apk add --no-cache libc6-compat

# Set the working directory inside the container
WORKDIR /app

# Install Yarn globally
# RUN npm install -g yarn

# Copy only the necessary package files to leverage Docker layer caching
COPY package.json yarn.lock ./

# Install dependencies using Yarn
# --frozen-lockfile ensures the lockfile is respected, making builds reproducible
RUN yarn install --frozen-lockfile


# --- STAGE 2: Application Build (builder) ---
FROM node:22-alpine AS builder

WORKDIR /app

# Install Yarn globally in the builder stage as well
# RUN npm install -g yarn

# Copy the installed dependencies from the 'deps' stage
# This step ensures build-time dependencies are available
COPY --from=deps /app/node_modules ./node_modules
COPY package.json ./

# Copy the entire source code
COPY . .

# Environment variable for Next.js build
ENV NEXT_TELEMETRY_DISABLED 1

# Execute the Next.js build command
RUN yarn run build

# --- STAGE 3: Production Runner (runner) ---
# Use a minimal production-ready environment
FROM node:22-alpine AS runner

# Set the environment variable for production
ENV NODE_ENV production
# Set a fixed port for the Next.js server
ENV PORT 3000
# Disable Next.js telemetry
ENV NEXT_TELEMETRY_DISABLED 1

# Install necessary utilities for Alpine
RUN apk add --no-cache libc6-compat

# Create a non-root user for security
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs
USER nextjs

WORKDIR /app

# CRUCIAL FIX: Copy the *full* node_modules from the build stage.
# This resolves dynamic dependency issues at runtime, especially for packages like styled-jsx
# that Next.js might look for outside the standalone bundle.
COPY --from=builder --chown=nextjs:nodejs /app/node_modules ./node_modules/

# Copy the server files from the standalone output
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./

# FIX FOR PWA: Copy the static assets required for precaching by the Service Worker
# These files (chunks, CSS) are located at /app/.next/static and must be copied to the runner's root.
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

# Copy public files (including the generated Service Worker entry point)
COPY --from=builder --chown=nextjs:nodejs /app/public ./public

# Expose the application port
EXPOSE 3000

# Start the Next.js server using the generated standalone entry point
CMD ["node", "server.js"]
