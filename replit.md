# Access Haiti - Telecommunications Website

## Overview

Access Haiti is a telecommunications provider website offering fiber internet, 4G LTE mobile services, and TV packages in Haiti. The application is built as a modern single-page application (SPA) with a React frontend and Express backend, featuring a Verizon-inspired bold, product-focused design aesthetic. The platform showcases service offerings, pricing plans, coverage information, handles customer contact inquiries, displays equipment catalogs, and provides prepaid recharge functionality.

**Bilingual Support:** The site features a complete French/English language switching system with instant translation of all interface elements and content.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build Tool**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast HMR (Hot Module Replacement)
- Wouter for lightweight client-side routing (replacing React Router)
- Single-page application architecture with route-based code organization

**UI Component System**
- Radix UI primitives for accessible, unstyled components (@radix-ui/*)
- shadcn/ui design system built on Radix with Tailwind CSS
- Custom component library in `client/src/components/` with reusable cards, heroes, navigation
- "New York" style variant from shadcn/ui configuration

**Styling Approach**
- Tailwind CSS with custom design tokens matching telecommunications brand
- CSS custom properties for theme variables (light/dark mode support)
- Verizon-inspired design guidelines: bold typography, product-focused layouts, red primary color
- Inter font family for clean, modern typography
- Hover and active state utilities (`hover-elevate`, `active-elevate-2`) for interactive feedback

**State Management**
- TanStack Query (React Query) for server state management and API caching
- React Hook Form with Zod validation for form handling
- Local component state with React hooks (useState, useEffect)

**Internationalization (i18n)**
- React Context API (LanguageContext) for language state management
- Centralized translations file (`client/src/lib/translations.ts`) with FR/EN content
- Language preference persisted in localStorage
- Language dropdown menu in Navigation utility bar (top right) with FR/EN options and visual highlighting
- Components converted: Navigation, Footer, Home, Entreprise (other pages to be migrated)
- Default language: French (fr)

**WhatsApp Integration & CTAs**
- Comprehensive WhatsApp contact system with 115+ context-specific pre-filled messages across the entire application
- WhatsApp number: +509 3912-6000 (`https://wa.me/50939126000`)
- Each CTA includes a pre-filled message tailored to the specific service, plan, or feature being promoted
- Message format: "Bonjour, je suis intéressé(e) par [SERVICE SPÉCIFIQUE] d'Access Haiti."
- URL encoding: %2C (comma), %20 (space), %C3%A9 (é), %C3%AA (ê), %25 (percent)
- **Personalized messages by context:**
  - Fiber plans: Includes plan name, speed, and price (e.g., "Fiber Optic Pro 150Mbps à 70$")
  - Mobile plans: Includes LTE plan details and pricing
  - TV packages: Includes channel count and pricing (HTG or USD)
  - Bundles: Includes combined service details (e.g., "bundle Home Pro Go (150Mbps+94ch) à 70$")
  - Equipment: Specific device names (routers, hotspots, decoders)
  - Business services: Professional services (cameras, VoIP, network security, cabling)
  - Promotions: Specific offer details (installation gratuite, payment bonuses)
  - Store inquiries: Location-specific interest messages
  - Coverage notifications: Request for fiber/mobile availability updates
  - Support: General help requests and technical support
- BundleCard component accepts customizable `whatsappUrl` prop for flexible message customization
- All interactive CTAs have unique `data-testid` attributes for testing

### Backend Architecture

**Server Framework**
- Express.js as the HTTP server framework
- Node.js with ES modules (`"type": "module"`)
- TypeScript for type safety across the stack
- HTTP server creation via Node's `http` module

**API Design**
- RESTful API endpoints under `/api` prefix
- Contact inquiry endpoints: `POST /api/contact`, `GET /api/contact`
- JSON request/response format with validation via Zod schemas
- Centralized error handling middleware

**Data Storage Strategy**
- In-memory storage implementation (`MemStorage` class) for development
- Drizzle ORM configured for PostgreSQL migration path
- Schema definitions in `shared/schema.ts` for type sharing between client/server
- Separation of concerns: storage interface (`IStorage`) allows swapping implementations

**Development Environment**
- Vite middleware mode for dev server integration with Express
- Custom logging with timestamp formatting for request/response tracking
- Replit-specific plugins for development tooling (cartographer, dev banner, error overlay)

### Database Schema

**Current Implementation**
- Two main tables: `users` and `contact_inquiries`
- UUID primary keys with PostgreSQL `gen_random_uuid()`
- Timestamps for inquiry tracking (`createdAt`)
- Drizzle ORM schema definitions with Zod validation schemas

**Users Table**
- Fields: id (UUID), username (unique text), password (text)
- Currently unused in the application but present for future authentication

**Contact Inquiries Table**
- Fields: id (UUID), name, email, phone, message, createdAt (timestamp)
- Captures customer contact form submissions
- No authentication required for submission

### Application Structure

**Monorepo Organization**
- `/client` - Frontend React application
- `/server` - Express backend API
- `/shared` - Shared TypeScript types and schemas
- `/attached_assets` - Static images and generated assets

**Page Components**
- Home: Service overview with hero, pricing cards, feature sections. Includes new sections: "What unlimited really means" (4 cards: Fiber & Backup, Mobility, Advanced WiFi, TV Everywhere), Access Haiti Prepaid with Creole slogan and 4 feature cards, Network Security consultation CTA, Business Solutions showcase (Broadband, Business Continuity, Managed IT, Network Security). **Fully bilingual (FR/EN).**
- Entreprise (/entreprise): B2B business services page featuring 5 professional services (Security Cameras, VoIP & IP Phone, Network Security & Firewall, Dedicated Business Internet up to 10 Gbps, Network Cabling), 3 business size categories (Small Businesses, Medium Businesses, Large Enterprises), "Why Choose" section with certified experts/24-7 support/rapid response, CTA section, and quote request section. Based on https://accesshaiti.com/bizsol/. **Fully bilingual (FR/EN).**
- Internet: Complete fiber/AirFiber plans with real Access Haiti pricing. Features 3 Fiber Optic plans (Pro $70/150Mbps, Advance $120/250Mbps, Biz $200/400Mbps), 3 AirFiber plans (Basic $60/30Mbps, Access $75.90/50Mbps, Streaming Plus $163.90/125Mbps), 3 LTE mobility plans, fiber equipment section, 4G LTE equipment, prepaid Alèz section with detailed Daily/Volume plan cards. All plans include TeleHaiti, promotional offers (free installation, payment bonuses, credit card savings), 2-year price guarantee, and VIP support.
- Internet Fixe: Focused fixed internet solutions page featuring only Fiber Optic (3 plans: Pro, Advance, Biz), AirFiber (3 plans: Basic, Access, Streaming Plus), and Mesh WiFi system. Includes Mesh WiFi Premium solution ($150 one-time installation) with WiFi 6 coverage up to 500m², 100+ simultaneous devices, and special offer (free Mesh WiFi with Fiber Biz plan). Promotional details include free installation with 3 months advance, payment bonuses, and VIP support.
- Mobile: 4G LTE mobile service offerings (English language to match official Access Haiti materials)
- TV: Complete TeleHaiti television service page featuring Prepaid Plans (Relax HTG 1000/52ch, Relax Pro HTG 2700/99ch, Relax Max HTG 4000/124ch), TeleHaiti Wireless plans (Alpha HTG 300/24ch to Best HTG 2800/126ch), WiFoot sports package (500 HTG, 14 sports channels), Full plan (HTG 3500/138ch with Premium, Disney, Discovery), Internet+TV bundles (Go $9.99/94ch, Flex $19.99/126ch, Premier $29.99/138ch), Full+ package ($39.99/174ch IPTV), International Plans, and specialized packages (Sports, Kids, Movie, Premium Movies). Includes 4 streaming technologies (wireless TV, IPTV, Hybrid Box) with 60+ years Telehaiti experience, Timeshift/Recording features.
- Solutions Maison (/solutions): Home solutions page (formerly "Solutions") featuring Mesh WiFi System ($150), security cameras (from $99), smart home automation, backup internet ($50/month), parental controls, and guest network. Includes 3 special bundled packages (Sécurité Complète $599, Maison Intelligente $299+$50/mo, Ultra Connecté $899) with step-by-step process and contact CTAs. French-only content.
- Bundle (/bundle): Service bundling page featuring Fiber TV bundles (Home Pro Go $70/150Mbps+94ch, Home Advance Flex $120/250Mbps+126ch, Home Biz Premier $200/400Mbps+138ch) and LTE TV bundles (BasicGo $63.99/12Mbps+94ch, RegularFlex $99.99/15Mbps+126ch, PremiumPremier $149.99/20Mbps+138ch). Includes benefits section (hassle-free management, enhanced features, flexibility), detailed plan features/usage/savings, "Toutes Nos Promotions" section with 6 promotional deals, and final CTA section. Content matches official Access Haiti bundle offerings.
- Deals: Promotional bundles and discounts
- Coverage: Coverage checker tool with Haiti-specific location database
- Contact: Customer inquiry form with backend API integration
- Equipements: Device catalog (routers, phones, hotspots, TV decoders)
- TopUp: Recharge/prepaid top-up page with online payment flow and store locations
- Illimité: Unlimited fiber bundles combining internet, TV, and mobile hotspot services
- Magasins (/magasins, /stores): Store locator page featuring 18 Access Haiti locations across 6 regions (Pétion-Ville, Port-au-Prince, Artibonite, Nord, Ouest, Sud). Includes real-time search functionality, Google Maps integration, contact details (phone, email, hours), and unique data-testid attributes for all elements. Each store identified by unique slug combining region+name+address for deterministic testing.

**Reusable Components**
- Hero: Full-width hero sections with CTAs (supports optional images with gradient fallback)
- PricingCard: Service plan display with features, optional subtitle for speed display, and currency support ($ or HTG)
- BundleCard: Detailed bundle display with speed/channel badges, plan features, best usage scenarios, and bundle savings highlights
- ServiceCard: Product/service highlighting
- DealCard: Promotional offer display
- FeatureSection: Grid-based feature showcases
- CoverageChecker: Haiti-specific coverage checker with fiber/mobile/no-coverage states
- Navigation: 3-tier navigation system with responsive mobile menu. **Bilingual support.**
  - **Utility bar** (top): Personal, Prepaid links + Language dropdown (FR/EN with flag icon) + **Nos Magasins** link (→ /magasins)
  - **Main navigation**: Internet, Télévision, **Entreprise** (/entreprise for B2B services), **Solutions Maison** (/solutions for home solutions), Équipements
  - **Icon navigation**: Illimité, Mobilité, Internet Fixe, Bundle, **TV en direct** (→ https://portal.telehaiti.net, opens in new tab)
- Footer: Multi-column footer with real Access Haiti contact information (+509 2812-6000, info@accesshaiti.net, 60 Rue Geffrard, Pétion-Ville). **Bilingual support.**

### Build & Deployment

**Development**
- `npm run dev` - Starts Vite dev server with Express backend
- `tsx` for TypeScript execution without compilation
- Hot module replacement for instant updates

**Production Build**
- `npm run build` - Vite builds React app, esbuild bundles server
- Client output: `dist/public/`
- Server output: `dist/index.js` (ESM bundle)
- `npm start` - Runs production server

**Static Asset Handling**
- Vite handles client assets during development
- Express serves static files from `dist/public` in production
- Image assets in `attached_assets/` with TypeScript path alias `@assets`

## External Dependencies

### UI & Component Libraries
- **Radix UI**: Accessible component primitives (dialogs, dropdowns, navigation, forms)
- **shadcn/ui**: Pre-built component system on Radix
- **Lucide React**: Icon library for UI elements
- **Embla Carousel**: Carousel/slider functionality
- **cmdk**: Command palette component

### Form & Validation
- **React Hook Form**: Form state management
- **Zod**: Runtime schema validation
- **@hookform/resolvers**: Zod integration with React Hook Form
- **drizzle-zod**: Zod schema generation from Drizzle tables

### Data Fetching & State
- **TanStack Query**: Server state management, caching, synchronization
- **Drizzle ORM**: Type-safe SQL query builder
- **@neondatabase/serverless**: Neon PostgreSQL driver (configured but not actively used)

### Styling & Utilities
- **Tailwind CSS**: Utility-first CSS framework
- **class-variance-authority**: Type-safe variant styles
- **clsx & tailwind-merge**: Conditional className utilities
- **PostCSS & Autoprefixer**: CSS processing

### Routing & Navigation
- **Wouter**: Lightweight routing library (~1.2KB)
- **React Router**: Not used (Wouter chosen instead)

### Development Tools
- **TypeScript**: Type safety across frontend and backend
- **Vite**: Build tool and dev server
- **esbuild**: Fast JavaScript bundler for server code
- **tsx**: TypeScript execution for Node.js
- **Drizzle Kit**: Database migration toolkit

### Replit-Specific
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay
- **@replit/vite-plugin-cartographer**: Development tooling
- **@replit/vite-plugin-dev-banner**: Development banner

### Backend Runtime
- **Express**: Web application framework
- **connect-pg-simple**: PostgreSQL session store (configured, unused)
- **date-fns**: Date manipulation library

### Database
- **PostgreSQL**: Configured via Drizzle with Neon serverless driver
- **DATABASE_URL**: Environment variable for connection string
- Currently using in-memory storage, Postgres schema defined for future migration