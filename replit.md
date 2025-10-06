# Gerenciador de Clientes

## Overview

This is a full-stack customer management application (Client Manager) built with a modern React frontend and Express backend. The application provides CRUD operations for managing customer records with a clean, Material Design-inspired interface. It's designed to help users organize client information including names, contact details, addresses, and custom observations in a professional and efficient manner.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast hot module replacement
- Wouter for lightweight client-side routing
- TanStack Query (React Query) for server state management and data caching

**UI Component System**
- Shadcn/UI component library with Radix UI primitives for accessible components
- Tailwind CSS for utility-first styling with custom design tokens
- Custom design system based on Material Design principles with Portuguese language support
- Responsive layout system with mobile-first approach (breakpoint at 768px)

**Form Management**
- React Hook Form for performant form state management
- Zod schema validation with @hookform/resolvers for type-safe form validation
- Real-time validation feedback with error messages

**State Management Pattern**
- Server state managed via TanStack Query with optimistic updates
- Local UI state managed with React hooks
- Form state isolated to form components via React Hook Form

### Backend Architecture

**Server Framework**
- Express.js as the HTTP server framework
- RESTful API design with JSON request/response format
- Middleware pattern for request logging and error handling

**API Structure**
- `GET /api/customers` - Retrieve all customers
- `POST /api/customers` - Create new customer
- `PUT /api/customers/:id` - Update existing customer
- `DELETE /api/customers/:id` - Delete customer

**Data Validation**
- Zod schemas shared between frontend and backend (in `/shared` directory)
- Server-side validation using `zod-validation-error` for user-friendly error messages
- Input sanitization through schema validation

**Development Tooling**
- Hot module replacement in development via Vite integration
- Request/response logging middleware for debugging
- TypeScript compilation checking without emit

### Data Storage

**Database**
- PostgreSQL as the primary database (via Neon serverless)
- Drizzle ORM for type-safe database operations and migrations
- WebSocket connection pooling for serverless PostgreSQL access

**Schema Design**
- Single `customers` table with the following fields:
  - `id` (varchar, primary key, UUID auto-generated)
  - `name` (text, required)
  - `email` (text, optional)
  - `phone` (text, optional)
  - `address` (text, optional)
  - `observations` (text, optional)

**Data Access Layer**
- Repository pattern implemented via `IStorage` interface
- `DbStorage` class provides concrete implementation using Drizzle ORM
- All database queries use parameterized statements to prevent SQL injection

### External Dependencies

**Database Service**
- Neon Serverless PostgreSQL (`@neondatabase/serverless`)
- Requires `DATABASE_URL` environment variable
- WebSocket support via `ws` package for serverless connections

**UI Component Libraries**
- Radix UI primitives for accessible, unstyled components
- Lucide React for icon system
- Embla Carousel for carousel components
- date-fns for date formatting and manipulation

**Validation & Schema**
- Zod for runtime schema validation
- drizzle-zod for automatic Zod schema generation from Drizzle tables
- Shared schemas ensure frontend/backend consistency

**Build & Development Tools**
- Vite plugins for development experience (@replit/vite-plugin-runtime-error-modal, @replit/vite-plugin-cartographer)
- esbuild for server bundling in production
- tsx for TypeScript execution in development

**Styling System**
- Tailwind CSS with PostCSS processing
- Autoprefixer for browser compatibility
- Custom color palette defined in CSS variables (HSL color space)
- class-variance-authority (CVA) for variant-based component styling

**Key Design Decisions**
- Monorepo structure with shared types between client and server
- Environment-based configuration (development vs production)
- Static file serving in production from `/dist/public`
- API routes prefixed with `/api` to avoid conflicts with client routing