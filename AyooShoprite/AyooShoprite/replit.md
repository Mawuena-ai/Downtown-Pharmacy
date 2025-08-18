# Overview

This is a modern e-commerce web application for "Ayoo Shoprite", an online shopping platform. The application is built with a full-stack TypeScript architecture using React for the frontend and Express.js for the backend. It features a comprehensive product catalog system with categories, flash sales, featured products, shopping cart functionality, and newsletter subscription capabilities. The application provides a complete shopping experience with product search, filtering, and cart management.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for build tooling
- **UI Library**: Shadcn/ui components built on Radix UI primitives for accessibility
- **Styling**: Tailwind CSS with custom design tokens and CSS variables
- **State Management**: TanStack Query for server state and local React hooks for client state
- **Routing**: Wouter for lightweight client-side routing
- **Component Structure**: Modular component architecture with reusable UI components

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database ORM**: Drizzle ORM for type-safe database operations
- **API Design**: RESTful API endpoints with proper error handling and logging
- **Data Storage**: In-memory storage implementation with interfaces for easy database migration
- **Session Management**: Ready for PostgreSQL session storage with connect-pg-simple

## Database Schema Design
- **Categories**: Hierarchical category structure with parent-child relationships
- **Products**: Comprehensive product model with pricing, inventory, ratings, and metadata
- **Newsletter**: Email subscription management system
- **Relationships**: Foreign key constraints between products and categories

## Key Features
- **Product Catalog**: Multi-category product browsing with search and filtering
- **Shopping Cart**: Persistent cart with local storage and quantity management
- **Flash Sales**: Time-limited promotional products with countdown timers
- **Newsletter**: Email subscription with validation and consent tracking
- **Responsive Design**: Mobile-first approach with adaptive layouts

## Development Tooling
- **Build System**: Vite with TypeScript compilation and hot module replacement
- **Code Quality**: ESLint and TypeScript strict mode for type safety
- **Development Experience**: Replit integration with error overlay and debugging tools

# External Dependencies

## Database & ORM
- **Drizzle ORM**: Type-safe database operations and migrations
- **@neondatabase/serverless**: PostgreSQL database driver for serverless environments
- **connect-pg-simple**: PostgreSQL session store for Express sessions

## UI & Styling
- **Radix UI**: Accessible component primitives for complex UI interactions
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **Shadcn/ui**: Pre-built component library following design system principles
- **Lucide React**: Modern icon library for consistent iconography

## State Management & Data Fetching
- **TanStack Query**: Server state management with caching and synchronization
- **React Hook Form**: Form handling with validation and performance optimization
- **Zod**: Runtime type validation and schema definitions

## Development & Build Tools
- **Vite**: Fast build tool with TypeScript support and development server
- **PostCSS**: CSS processing with Tailwind CSS integration
- **TSX**: TypeScript execution for server-side development

## Utility Libraries
- **Class Variance Authority**: Type-safe variant styling system
- **Date-fns**: Modern date manipulation library
- **Wouter**: Lightweight routing library for React applications