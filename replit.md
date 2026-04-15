# Prime Line Tires Website

## Overview

This is a commercial website for Prime Line Tires, Inc., a wholesale commercial truck tire supplier based in Southern California. The application is a full-stack web application featuring a marketing landing page with contact form functionality. The site showcases the company's services (tire sales, delivery, installation), brand partnerships (Dynamo, APLUS, RBP, ARISUN, Pirelli, Firestone, Bridgestone, Yokohama, Continental), customer testimonials, and provides lead generation through a contact form. The site has 177 total URLs including 9 brand pages, 54 tire product pages (14 original + 33 Pirelli + 4 new brands + 3 new Dynamo), 99 location pages, 7 blog posts, and 8 main pages.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for development and production builds
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **UI Components**: shadcn/ui component library (Radix UI primitives)
- **Animations**: Framer Motion for page animations
- **Forms**: React Hook Form with Zod validation

The frontend follows a component-based architecture with:
- Page components in `client/src/pages/`
- Reusable UI components in `client/src/components/ui/`
- Feature components in `client/src/components/`
- Custom hooks in `client/src/hooks/`

### Backend Architecture
- **Runtime**: Node.js with Express 5
- **Language**: TypeScript (compiled with tsx)
- **API Pattern**: REST API with JSON payloads
- **Development**: Vite dev server integration for HMR

The server follows a simple structure:
- `server/index.ts` - Express app setup and middleware
- `server/routes.ts` - API route definitions
- `server/storage.ts` - Data access layer abstraction
- `server/vite.ts` - Vite integration for development
- `server/static.ts` - Static file serving for production
- `server/bot-detection.ts` - Bot user agent detection for SEO
- `server/prerender-service.ts` - Playwright-based page prerendering with caching
- `server/dynamic-rendering.ts` - Middleware for serving pre-rendered HTML to bots

### Dynamic Rendering (SEO)
The site implements dynamic rendering to optimize for search engines:
- **Bot Detection**: Identifies crawlers (Googlebot, Bingbot, etc.) by user agent
- **Prerendering**: Uses Playwright to render full HTML for bot requests
- **Caching**: Pre-rendered pages are cached for 1 hour to reduce load
- **Fallback**: Regular users get the normal React SPA experience

This allows search engine crawlers to receive fully-rendered HTML while users get the fast SPA experience.

### Data Storage
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema**: Defined in `shared/schema.ts` using drizzle-orm
- **Migrations**: Managed via `drizzle-kit push`
- **Current Storage**: In-memory storage implementation (MemStorage class) with interface allowing easy swap to database

Database schema includes:
- `users` table - User authentication
- `contact_submissions` table - Contact form submissions

### Path Aliases
- `@/*` maps to `client/src/*`
- `@shared/*` maps to `shared/*`
- `@assets/*` maps to `attached_assets/*`

### Build System
- Development: `npm run dev` runs tsx with Vite middleware
- Production: `npm run build` creates optimized bundles using esbuild (server) and Vite (client)
- Output: `dist/` directory with `index.cjs` (server) and `public/` (client assets)

### Internal Linking System (SEO)
The site implements comprehensive internal linking for SEO and user retention:
- **Data Layer**: `shared/internal-links.ts` — centralized product/brand/blog data with relationship functions (`getRelatedProducts`, `getOtherBrands`, `getBrandForProduct`)
- **Component**: `client/src/components/related-links.tsx` — reusable `RelatedLinks` component with 5 page types: `product`, `brand`, `blog`, `static`, `location`
- **Coverage**: All 70+ pages include internal links — product pages link to related products, other brands, and blog posts; brand pages link to other brands and blog resources; blog posts have contextual inline links within content and related links sections; static pages (careers, privacy, returns, contact) link to brands, products, and blog
- **Blog Content Links**: All 7 blog posts contain contextual `<a href>` links to product pages, brand pages, and the contact page within their HTML content

## External Dependencies

### Database
- **PostgreSQL**: Required for production (configured via `DATABASE_URL` environment variable)
- **Drizzle Kit**: Database migrations and schema management
- **connect-pg-simple**: PostgreSQL session storage

### UI/UX Libraries
- **Radix UI**: Full suite of accessible UI primitives
- **Framer Motion**: Animation library
- **Lucide React**: Icon library
- **React Icons**: Additional icon sets (social media icons)
- **Embla Carousel**: Carousel functionality
- **Vaul**: Drawer component
- **cmdk**: Command menu component

### Form & Validation
- **React Hook Form**: Form state management
- **Zod**: Schema validation
- **drizzle-zod**: Zod schema generation from Drizzle schemas

### Development Tools
- **Replit plugins**: Error overlay, cartographer, dev banner (development only)
- **TypeScript**: Type checking
- **PostCSS/Autoprefixer**: CSS processing