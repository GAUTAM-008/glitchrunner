# Overview

This is a retro-style web-based platformer game called "Glitch Escapes" built as a full-stack application. The game features dynamic glitch effects, avatar selection with unique superpowers, and retro 8-bit/16-bit aesthetics with modern web technologies. Players navigate through corrupted digital worlds, avoiding glitches while trying to reach exit portals before the world collapses.

The application uses a React frontend with Three.js for 3D rendering, Express.js backend, and PostgreSQL database with Drizzle ORM. The architecture supports both development and production deployment on Vercel.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The frontend is built with React and TypeScript using Vite as the build tool. The game utilizes Three.js through React Three Fiber for 3D graphics and game rendering. The UI components are built with Radix UI primitives and styled with Tailwind CSS for a cohesive design system.

Key architectural decisions:
- **State Management**: Zustand stores handle game state, avatar selection, and mobile controls
- **3D Rendering**: React Three Fiber provides declarative 3D scene management with Three.js
- **Component Structure**: Modular components separate game logic (Player, Platform, Portal) from UI (Menu, GameUI, MobileControls)
- **Responsive Design**: Mobile-first approach with dedicated mobile controls and touch handling
- **Retro Effects**: Custom shader effects and post-processing for authentic retro aesthetics

## Backend Architecture
The backend uses Express.js with TypeScript in a minimal REST API configuration. The server handles static file serving in development through Vite integration and provides API endpoints prefixed with `/api`.

Key architectural decisions:
- **Development Setup**: Vite middleware integration for hot reloading and asset handling
- **Production Build**: Separate client and server builds with static file serving
- **Modular Routes**: Route registration system allows easy API expansion
- **Error Handling**: Centralized error middleware with status code handling

## Data Storage Solutions
The application uses a hybrid storage approach with Drizzle ORM for database operations:

**Development Storage**:
- In-memory storage implementation for rapid development and testing
- Simple Map-based data structures for user management

**Production Storage**:
- PostgreSQL database through Neon Database serverless connection
- Drizzle ORM provides type-safe database operations and migrations
- Schema definition shared between client and server for consistency

Key design decisions:
- **Interface-based Storage**: IStorage interface allows switching between memory and database implementations
- **Type Safety**: Zod schemas validate data structures and provide TypeScript types
- **Migration Support**: Drizzle Kit handles database schema migrations

## Game Architecture
The game uses an object-oriented design with a central GameEngine managing game state and systems:

**Core Systems**:
- **Avatar System**: Class-based avatars with unique superpowers and cooldown mechanics
- **Glitch System**: Dynamic glitch effects that alter gameplay (platform flickering, reversed controls, gravity flips)
- **Level System**: Configurable level data with platforms, enemies, and environmental hazards
- **Physics**: Custom physics implementation for platformer mechanics (jumping, dashing, collision)

**Rendering Pipeline**:
- Three.js scene graph with React components for game objects
- Custom shaders and post-processing effects for retro visual style
- Particle systems for visual effects and atmospheric elements

# External Dependencies

## Database and Hosting
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Vercel**: Frontend and API hosting with automatic deployments
- **Drizzle ORM**: TypeScript-first ORM with PostgreSQL dialect

## Frontend Libraries
- **React Three Fiber**: React renderer for Three.js 3D graphics
- **Three.js Ecosystem**: @react-three/drei for helpers, @react-three/postprocessing for effects
- **Radix UI**: Accessible component primitives for consistent UI
- **Tailwind CSS**: Utility-first styling with custom design tokens
- **TanStack React Query**: Server state management and caching
- **Zustand**: Lightweight state management for client-side state

## Development Tools
- **Vite**: Fast build tool with TypeScript and React support
- **TypeScript**: Static typing across the entire application
- **ESBuild**: Fast JavaScript bundling for production builds

## Audio Integration
- **Music Player**: Custom implementation supports external music links
- **Retro Audio**: Placeholder system for integrating background music during gameplay

The application is designed for easy deployment and scaling, with clear separation between development and production configurations, and modular architecture that supports future feature expansion.