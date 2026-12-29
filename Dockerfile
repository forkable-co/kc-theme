# syntax=docker/dockerfile:1

# ── Stage 1: build the Keycloakify theme JAR from source ─────────────────────
# Keycloakify assembles the theme JAR with Maven, so this stage needs a JDK +
# Maven on top of Node. The output we care about is the "all other versions"
# JAR, which covers Keycloak 26.
FROM node:22-bookworm AS build

RUN apt-get update \
    && apt-get install -y --no-install-recommends maven default-jdk-headless \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Install deps against the lockfile first for layer caching.
COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build-keycloak-theme

# ── Stage 2: Keycloak with the forkable theme baked in ───────────────────────
# Matches the suite's pinned Keycloak (keycloak/values.yaml). Dropping the theme
# JAR into providers/ is all Keycloak needs — themes load at runtime, so no
# `kc.sh build` step is required. Set the realm's loginTheme to "forkable".
FROM quay.io/keycloak/keycloak:26.8.4

COPY --from=build \
    /app/dist_keycloak/keycloak-theme-for-kc-all-other-versions.jar \
    /opt/keycloak/providers/forkable-kc-theme.jar
