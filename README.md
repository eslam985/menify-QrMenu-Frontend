# Tabloz Frontend

Web app for **Tabloz**, a digital menu platform that replaces paper menus with a QR code. Restaurants manage their menu from a dashboard, and customers browse it instantly on their phones.

- **Live:** https://tabloz-bice.vercel.app
- **Example menu:** https://tabloz-bice.vercel.app/menu/restaurant-lamera
- **Backend API:** https://github.com/eslam985/menify-QrMenu-backend

## Tech Stack

| Area | Technology |
| --- | --- |
| Framework | Nuxt 4 (Vue 3, Composition API) |
| Language | TypeScript (strict mode) |
| State | Pinia |
| Styling | Tailwind CSS 4, dark/light mode (`@nuxtjs/color-mode`) |
| Validation | Zod |
| SEO | `@nuxtjs/sitemap`, `@nuxtjs/robots`, `nuxt-schema-org` |
| QR codes | `qrcode` |
| Deployment | Vercel |

## Hybrid Rendering

The app mixes server-side rendering and a client-side SPA, configured per route with Nuxt `routeRules`:

| Routes | Rendering | Why |
| --- | --- | --- |
| `/`, `/about`, `/contact`, `/terms`, `/privacy`, `/menu/:slug` | **SSR** | Public pages must be crawlable and fast on first load |
| `/dashboard/**`, `/auth/login`, `/auth/register` | **SPA** (`ssr: false`) | Private, interactive pages that don't need indexing |

Private routes are also disallowed in `robots.txt` and excluded from the sitemap, which is generated dynamically from the list of restaurants.

## Features

**Public menu**
- Restaurant page with category tabs, item details modal, and current offers
- Cart drawer for customers
- Share menu link and SEO metadata per restaurant
- Arabic interface (RTL) with a dark/light theme toggle

**Dashboard**
- Category, menu item (image upload and drag-style reordering), and offer management
- Staff accounts with role-based access (Admin, Editor, Viewer)
- QR code generator for the restaurant's menu link
- Profile page with password change and active sessions
- Login, registration, and forgot/reset password flows

## Project Structure

```
app/
├── components/    # dashboard/, menu/, home/, ui/ (base table, grid, form), common/
├── composables/   # state, search, and modal logic per feature (category, item, offer, staff...)
├── layouts/       # default and dashboard layouts
├── middleware/    # auth and guest route guards
├── pages/         # file-based routing
├── schemas/       # Zod schemas (client-side validation)
├── services/      # API calls per resource
├── stores/        # Pinia stores
├── types/         # TypeScript types
└── utils/         # helpers (formatters, API error handling, menu helpers)
server/routes/     # dynamic sitemap source
```

## Getting Started

```bash
git clone https://github.com/eslam985/menify-QrMenu-Frontend.git
cd menify-QrMenu-Frontend
npm install
npm run dev
```

### Environment variables

| Variable | Description | Default |
| --- | --- | --- |
| `NUXT_PUBLIC_SITE_NAME` | Brand name | `Tabloz` |
| `NUXT_PUBLIC_SITE_URL` | Public site URL (canonical links, sitemap) | `https://tabloz-bice.vercel.app` |
| `NUXT_PUBLIC_API_BASE` | API base path | `/api` |
| `NUXT_PUBLIC_SUPPORT_WHATSAPP` | Support WhatsApp number | empty |
| `NUXT_PUBLIC_SUPPORT_EMAIL` | Support email | empty |
| `NUXT_PUBLIC_SUPPORT_TELEGRAM` | Telegram username (without `@`) | empty |
| `NUXT_PUBLIC_SUPPORT_FACEBOOK` | Facebook page URL | empty |

### API proxy

Requests to `/api/**` are proxied to the backend through Nuxt `routeRules`. The browser only talks to the frontend's own domain, which keeps the refresh-token cookie first-party and avoids CORS issues.

### Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview the production build |
| `npm run type-check` | Type-check the app with `nuxt typecheck` |
| `npm run format` | Format with Prettier |

## Author

**Eslam Sayed**: [GitHub](https://github.com/eslam985) · [LinkedIn](https://linkedin.com/in/eslam-sayed-57681740a)