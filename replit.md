# Access Haiti - Telecommunications Website

## Overview
Access Haiti is a telecommunications provider website offering fiber internet, 4G LTE mobile services, and TV packages in Haiti. The application is a modern single-page application (SPA) with a React frontend and Express backend, featuring a Verizon-inspired, product-focused design. It showcases service offerings, pricing plans, coverage information, handles customer inquiries, displays equipment catalogs, and provides prepaid recharge functionality. The site fully supports both French and English with an instant translation system.

## User Preferences
Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend
- **Framework:** React 18 with TypeScript, Vite for building and development.
- **UI:** Radix UI primitives, shadcn/ui (New York style) with Tailwind CSS for styling, custom component library.
- **Styling:** Tailwind CSS with custom design tokens, CSS custom properties for theming (light/dark mode), Inter font family.
- **State Management:** TanStack Query for server state, React Hook Form with Zod for forms, React hooks for local state.
- **Internationalization:** React Context API for language management (FR/EN), translations in `client/src/lib/translations.ts`, language persisted in localStorage.
- **WhatsApp Integration:** Comprehensive system with 115+ context-specific pre-filled messages for CTAs.
- **Routing:** Wouter for client-side routing.
- **Pages:** Home, Entreprise (B2B services), Internet (Fiber, AirFiber, LTE, Prepaid), Internet Fixe, Mobile, TV (TeleHaiti packages), Solutions Maison (home solutions), Bundle, Deals, Coverage, Contact, Equipements, TopUp, Illimité, Magasins (store locator).
- **Reusable Components:** Hero, PricingCard, BundleCard, ServiceCard, DealCard, FeatureSection, CoverageChecker, 3-tier Navigation (Utility bar, Main navigation, Icon navigation), Footer.

### Backend
- **Framework:** Express.js with Node.js and TypeScript.
- **API Design:** RESTful API endpoints (`/api`) with JSON format, Zod validation, and centralized error handling.
- **Data Storage:** In-memory storage for development, Drizzle ORM configured for PostgreSQL migration path using `shared/schema.ts`.
- **Development:** Vite middleware integration, custom logging, Replit-specific plugins.

### Database
- **Schema:** Drizzle ORM defines `users` and `contact_inquiries` tables with UUID primary keys and timestamps.
- **Current Use:** `contact_inquiries` captures form submissions. `users` table is present for future authentication.
- **Configuration:** PostgreSQL via Drizzle, with Neon serverless driver configured.

### Monorepo Structure
- `/client`: Frontend React application.
- `/server`: Express backend API.
- `/shared`: Shared TypeScript types and schemas.
- `/attached_assets`: Static images.

## External Dependencies

### UI & Component Libraries
- Radix UI, shadcn/ui, Lucide React, Embla Carousel, cmdk.

### Form & Validation
- React Hook Form, Zod, @hookform/resolvers, drizzle-zod.

### Data Fetching & State
- TanStack Query, Drizzle ORM, @neondatabase/serverless.

### Styling & Utilities
- Tailwind CSS, class-variance-authority, clsx, tailwind-merge, PostCSS, Autoprefixer.

### Routing & Navigation
- Wouter.

### Development Tools
- TypeScript, Vite, esbuild, tsx, Drizzle Kit.
- Replit-specific: @replit/vite-plugin-runtime-error-modal, @replit/vite-plugin-cartographer, @replit/vite-plugin-dev-banner.

### Backend Runtime
- Express, connect-pg-simple, date-fns.

### Database
- PostgreSQL.