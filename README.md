# SUDES Nest Frontend

Single‑page storefront and admin console for a bird's nest ecommerce business. Built with Vue 3, Vite, Tailwind 4, and a custom Naive UI theme.

## Tech Stack
- Runtime: Vue 3 (Composition API) + Vite 6
- Styling: Tailwind CSS v4, animate.css, custom Naive UI light/dark themes
- UI/UX: Naive UI (admin), Heroicons, Swiper 11, Vue‑ECharts 5, Quill 2, Vue Toast Notification
- State & routing: Pinia, Vue Router 4 with auth/admin guards
- Data: Axios client with bearer token injection, 401 handler redirects, optional FormData uploads

## Project Layout
- `src/main.js` boots the app, Pinia, router, and global providers
- `src/router` route table with customer/admin areas and guards
- `src/stores` auth, cart, address, recent‑watch state persisted in `localStorage`
- `src/components` shared UI: header/footer, home sections, account widgets, product cards
- `src/views/Client` storefront pages: home, product/category/search detail, cart, checkout, auth (login/register/OTP/forgot/reset), account area, policies, order detail, thank‑you
- `src/views/Admin` admin portal: login/loading, dashboard with charts, product & category CRUD, orders, users, policies
- `src/utils` `axios` client + logger; `src/styles` Naive UI theme; `src/data/categories.js` static nav data

## Business Flows
- Authentication: email/password login, pending‑email OTP verification, Google OAuth redirect, forgot/reset password; token + user stored in `localStorage`
- Catalog & discovery: home pulls highlighted parent categories; category pages load by slug; search uses query against `/admin/product?search=...`; product detail supports variant selection, gallery, Quill description, reviews, and recently viewed tracking
- Cart: persisted guest cart with Pinia/localStorage, merge with server `/account/cart/merge` after login; add/update/remove syncs to `/account/cart`
- Checkout: saved or ad‑hoc address selection, VN address lookup from `public/address.json`, payment method toggle (bank transfer vs PayPal redirect), order creation via `/account/order`
- Account area: profile, saved addresses, order history/detail, reviews, password change, logout
- Admin: dashboard stats/charts (`/dashboard/orders`, `/dashboard/stats`), product CRUD with variants and image uploads, category tree management, order list with filters and status updates, user list, policy management

## Environment
- `.env.development` and `.env.production` set `VITE_API_URL` for all API calls
- Uses `withCredentials` in Axios; ensure CORS/session settings on the backend match the deployed origins

## Quick Fixes / Improvements
1) Router 404: import `NotFoundView` in `src/router/index.js`; current route points to an undefined component and will throw at runtime.  
2) Cart removal: `src/stores/cart.js` filters with `item.productId !== product.productId && item.SKU !== product.SKU`; this removes items with matching productId but different SKU. Replace with `!(idsMatch && skuMatch)` to delete only the targeted line item.  
3) Checkout compile error: `src/views/Client/CheckOut.vue` begins with stray text `bun` before `<template>`, which will break Vite/Vue compilation—delete the prefix.  
4) Public data via admin APIs: storefront pages call `/admin/category/*` and `/admin/product` search endpoints. Expose public equivalents or enforce auth; otherwise catalog data relies on admin privileges and may be rate‑limited or blocked.  
5) Reactive user state: `AccountView` reads `const user = authStore.user` then assigns `user.value`; use `storeToRefs(authStore)` or computed state to keep it reactive and avoid assignment to a non‑ref.  
6) Testing & quality: add unit tests for cart merge/update, checkout validation, and order status updates; enable CI with `npm run lint` and `npm run build`; consider migrating to TypeScript for DTO typing and safer API use.  
7) Security: tokens live in `localStorage`; if backend supports http‑only cookies, consider switching to reduce XSS risk.  
8) UX polish: standardize loading/error states on API calls (admin lists, category/detail pages), add empty‑state handling, and debounce search input.

## Scripts
- `npm run dev` start dev server
- `npm run build` production build
- `npm run preview` preview build
- `npm run lint` run eslint + oxlint; `npm run format` format `src/` with Prettier
