# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Photography portfolio and e-commerce platform (Photography Site Pro). Built with React 19 + TypeScript, currently using mock data with no backend. The project spec (`imports/photography-site-prompt.md`, in Chinese) targets a future full-stack version with Next.js 16, Supabase, and Cloudinary.

## Tech Stack

- **React 19** with React Router (`createBrowserRouter`) for client-side routing
- **TypeScript** (strict mode)
- **Tailwind CSS v4** — pure CSS config via `@source` directive in `styles/tailwind.css`, no `tailwind.config` file
- **shadcn/ui** (new-york style) — 46 Radix-based components in `app/components/ui/`
- **next-themes** — dark mode via `.dark` class
- **Framer Motion** — animations imported from `"motion/react"`
- **Lucide React** — icons
- **sonner** — toast notifications

## Architecture

### Entry Points
- `app/App.tsx` — Root component: ThemeProvider → AppProvider → RouterProvider
- `app/routes.ts` — All route definitions using `createBrowserRouter`

### Global State (`app/context/AppContext.tsx`)
Single React Context (`useApp()` hook) manages:
- **Cart** — add/remove/update/clear items, cart sidebar toggle
- **Auth** — mock login/logout with role-based access (`admin` | `client` | `visitor`)
- **Locale** — language switching (zh-TW default, en, ja, ko)

### Routing Structure
- `/` — Public pages (portfolio, blog, shop, booking, about, contact, services)
- `/admin` — Admin panel with nested sub-routes (photos, products, bookings, orders, blog, users, delivery, messages, media, settings, audit). Uses `AdminPage` as layout with `AdminSubPage` for all sections.
- `/dashboard` — Customer dashboard with nested sub-routes (orders, bookings, gallery, reviews, notifications, profile). Uses `DashboardPage` as layout with `DashboardSubPage` for all sections.
- `/login`, `/register` — Auth pages

### Component Organization
- `app/components/ui/` — shadcn/ui primitives (do not edit manually; regenerate with shadcn CLI)
- `app/components/layout/` — Root, Header, Footer, CartSidebar
- `app/components/figma/` — ImageWithFallback utility
- `app/pages/` — Page components, one per route

### Data Layer
- `app/data/mockData.ts` — All mock data and TypeScript interfaces (Photo, BlogPost, Product, ProductVariant, BookingPackage, Service, Testimonial, Stat)
- No backend/API calls yet; all data is imported directly from mockData

### Styling
- `styles/index.css` — Imports fonts, tailwind, and theme in order
- `styles/theme.css` — OKLCH color scheme with CSS custom properties, light/dark variants, base typography
- `styles/fonts.css` — Google Fonts (Playfair Display for headings, Inter for body, Noto Sans TC for CJK)
- Colors use `--primary`, `--secondary`, `--muted`, `--accent`, `--destructive` CSS variables

## Mock Auth Credentials
- Admin: `admin@photo.tw` / `admin123`
- Client: `client@photo.tw` / `client123`

## Conventions
- UI text is primarily in Traditional Chinese (zh-TW)
- Currency is TWD (New Taiwan Dollar)
- Payment methods: Stripe, ECPay, LINE Pay, Bank Transfer
- Import animations from `"motion/react"`, not `"framer-motion"`
