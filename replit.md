# LannyLernerthearchitech - Architecture Landing Page

## Overview

This is a single-page luxury architecture firm landing page for "LannyLernerthearchitech" - a nationwide architectural practice with offices in New York and Minnesota serving all 50 U.S. states. The site is designed to impress visitors visually using AI-generated architectural imagery, establish credibility through a large professional team display (15+ members), and convert visitors through a prominent phone call-to-action (817-357-8105).

The project follows a high-end NYC architectural firm aesthetic with modern, minimal, and clean design principles. No backend forms or email submissions are used - the sole conversion mechanism is phone contact.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **Styling**: Tailwind CSS with custom design tokens
- **Component Library**: shadcn/ui (Radix UI primitives with custom styling)
- **State Management**: TanStack React Query for server state
- **Build Tool**: Vite with React plugin

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript (ESM modules)
- **Development**: tsx for TypeScript execution
- **Production Build**: esbuild bundles server code, Vite bundles client

### Project Structure
```
client/           # React frontend application
  src/
    components/ui/  # shadcn/ui component library
    pages/          # Page components (home, not-found)
    hooks/          # Custom React hooks
    lib/            # Utility functions
server/           # Express backend
  index.ts        # Server entry point
  routes.ts       # API route definitions
  storage.ts      # Data storage interface
  static.ts       # Static file serving
  vite.ts         # Vite dev server integration
shared/           # Shared types and schemas
  schema.ts       # Drizzle ORM schema definitions
attached_assets/  # Static assets including AI-generated images
```

### Design System
- **Typography**: Playfair Display (luxury serif for headings), Inter/DM Sans (body text)
- **Color Scheme**: HSL-based CSS custom properties with light/dark mode support
- **Spacing**: Tailwind default scale (4, 8, 12, 16, 20, 24, 32)
- **Layout**: Full-width sections with max-w-7xl contained content, mobile-first responsive

### Key Design Patterns
- Single-page scroll layout with smooth section transitions
- Full-viewport hero with dark overlay for text readability
- Responsive image grids (1 col mobile → 2-3 tablet → 4-5 desktop)
- Hover animations on gallery images and service cards
- Prominent phone CTA button with blurred glass effect
- **Lightbox Gallery**: Click portfolio images to view full-size with prev/next navigation and keyboard controls
- **Testimonials Carousel**: Auto-rotating client quotes (6s interval) with dot navigation, pauses on hover

### Recent Changes (Dec 2024)
- Added testimonials section with 5 client quotes and rotating carousel functionality
- Implemented lightbox gallery for portfolio images with keyboard navigation (arrow keys + escape)
- All sections have scroll-triggered animations for visual polish
- Expanded portfolio gallery from 7 to 13 AI-generated architecture images
- Added contact form with Name, Email, Phone, Address, and Message fields
- Integrated Telegram bot for receiving contact form submissions (requires TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID secrets)

## External Dependencies

### Database
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema**: Basic users table defined in shared/schema.ts
- **Connection**: Requires DATABASE_URL environment variable

### UI Component Primitives
- Radix UI (comprehensive set: dialog, dropdown, tabs, tooltip, etc.)
- Embla Carousel for image carousels
- react-day-picker for calendar components
- cmdk for command palette
- vaul for drawer components

### Development Tools
- Replit-specific plugins (runtime-error-modal, cartographer, dev-banner)
- drizzle-kit for database migrations
- drizzle-zod for schema validation

### Third-Party Services
- Google Fonts (Playfair Display, Inter, DM Sans, Fira Code, Geist Mono)
- AI-generated images stored in attached_assets/generated_images/