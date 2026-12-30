<p align="center">
  <img src=".github/banner.svg" alt="kc-theme — login theme" width="100%">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/login%20theme-7c3aed?style=flat-square&labelColor=7c3aed" alt="login theme">&nbsp;
  <img src="https://img.shields.io/badge/license-MPL--2.0-2563eb?style=flat-square" alt="MPL-2.0">&nbsp;
  <img src="https://img.shields.io/badge/deploy-self--hosted-16a34a?style=flat-square" alt="self-hosted">&nbsp;
  <img src="https://img.shields.io/badge/stack-React%20·%20Keycloakify-475569?style=flat-square" alt="React · Keycloakify">&nbsp;
  <a href="https://github.com/forkable-co/suite"><img src="https://img.shields.io/badge/%E2%AC%A2%20forkable%20suite-7c3aed?style=flat-square&labelColor=0b1020" alt="part of the forkable suite"></a>
</p>

A [Keycloakify](https://keycloakify.dev) theme that renders Keycloak's login
pages with the shared suite kit ([`@forkable-co/ui`](https://www.npmjs.com/package/@forkable-co/ui))
and design tokens (`@forkable-co/tokens`), so the suite sign-in reads like the
rest of the product rather than stock PatternFly.

It is the identity engine's front door for the suite (see the
[identity architecture](https://github.com/forkable-co/0-contrib/blob/main/docs/identity-architecture.md)):
Keycloak is the IdP, this is its theme.

## What's here

A React theme, not a CSS patch. Each Keycloak page is a React component built
against the real `kcContext`, so the markup is ours and the kit styles it
directly — nothing is layered on top of PatternFly and nothing breaks silently
across Keycloak upgrades.

- **Theme name:** `forkable` (set `loginTheme=forkable` on the realm).
- **Pages rebuilt with the kit:** **login** (`login.ftl`) first. Every other
  auth page still renders — it falls back to Keycloakify's default template +
  CSS — so the whole flow works while pages are branded one at a time.
- **Scope:** login theme only. Account and admin consoles stay default.

## How it ships

Keycloakify builds a theme JAR; the [`Dockerfile`](./Dockerfile) bakes it into a
Keycloak image (`FROM quay.io/keycloak/keycloak:26.8.4`, JAR into
`/opt/keycloak/providers/`). Themes load at runtime, so no `kc.sh build` step is
needed. The suite umbrella chart points its `keycloakx` subchart at this image
and sets the realm's `loginTheme`.

Published on a `vX.Y.Z` tag to **`ghcr.io/forkable-co/kc-theme`** (see
[`release.yml`](./.github/workflows/release.yml)).

## Develop

```sh
npm install
npm run dev          # preview pages in the browser with mock kcContext
npm run build-keycloak-theme   # TypeScript + Vite + the theme JARs (needs a JDK + Maven)
```

`npm run dev` renders a page from a mocked `kcContext`; uncomment the block in
`src/main.tsx` to choose which page. The build emits
`dist_keycloak/keycloak-theme-for-kc-*.jar` — for Keycloak 26 use the
`all-other-versions` JAR (what the Dockerfile copies).

### Build the image locally

```sh
docker build -t ghcr.io/forkable-co/kc-theme:dev .
```

## Layout

```
src/login/
  KcPage.tsx      route each pageId → our page (login) or the default fallback
  Template.tsx    the page shell: suite card, wordmark, greeting, KC messages
  pages/Login.tsx the sign-in form, posting the fields KC's authenticator expects
  theme.css       tokens + kit CSS + the login shell's own layout
vite.config.ts    themeName "forkable"
Dockerfile        Keycloak 26.8.4 + the theme JAR
```

## Licence

MPL-2.0.

## Part of the forkable suite

`kc-theme` is one piece of the **[forkable suite](https://github.com/forkable-co/suite)** — a self-hostable alternative to Microsoft&nbsp;365 / Google&nbsp;Workspace, built for NGOs and the social sector. One sign-in (Keycloak), one content plane (file0), your server.

[suite](https://github.com/forkable-co/suite) · [gateway](https://github.com/forkable-co/gateway) · [id0](https://github.com/forkable-co/id0) · [file0](https://github.com/forkable-co/file0) · [word0](https://github.com/forkable-co/word0) · [grid0](https://github.com/forkable-co/grid0) · [pdf0](https://github.com/forkable-co/pdf0) · [plan0](https://github.com/forkable-co/plan0) · [type0](https://github.com/forkable-co/type0)
