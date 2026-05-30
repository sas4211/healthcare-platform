# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- **Start development server**: `npm run dev` (runs at http://localhost:3000)
- **Build for production**: `npm run build`
- **Start production server**: `npm run start`
- **Run linter**: `npm run lint`
- **Install dependencies**: `npm install`

## Code Architecture & Structure

### Project Layout
- **`src/app/`**: Next.js 14 App Router directory containing all pages and layouts
- **`src/app/layout.tsx`**: Root layout with global styles, 3D canvas container, and metadata
- **`src/app/globals.css`**: Tailwind base styles with custom animations, gradients, and glass morphism effects
- **`src/app/page.tsx`**: Homepage featuring Three.js 3D background with animated gradient plane and particle system
- **Additional pages**: 
  - `src/app/about/page.tsx` - Company information and medical approach
  - `src/app/services/page.tsx` - Service offerings and how it works
  - `src/app/get-started/page.tsx` - Eligibility, pricing, testimonials, and enrollment

### Key Technical Decisions
- **3D Background**: Custom Three.js implementation in `useEffect` hooks for animated gradient backgrounds and floating particle systems
- **Styling**: Tailwind CSS 4 with custom CSS variables for color scheme (`--primary: #8B5CF6`, `--secondary: #06B6D4`, `--accent: #EC4899`)
- **Animations**: Custom CSS keyframes for gradient shifts, floating elements, pulses, and fade-in effects
- **UI Components**: Glass morphism backgrounds (`background: rgba(255, 255, 255, 0.1)` with backdrop-filter), hover lift effects, and gradient text
- **Images**: Configured in `next.config.ts` to allow Unsplash domains for future image optimization

### Important Files to Modify
- **Global Styles**: Edit `src/app/globals.css` for color scheme, animations, and reusable UI effects
- **3D Effects**: Modify the `useEffect` hook in `src/app/page.tsx` (and similar patterns in other pages) to adjust Three.js scene parameters
- **Page Content**: Update individual page files in `src/app/[page-name]/page.tsx` for text and structure changes
- **Metadata**: Adjust export const metadata in `src/app/layout.tsx` for SEO and social sharing

### Next.js Specific Notes
- Uses Next.js 16.2.4 with Turbopack for fast development
- App Router convention: each folder under `src/app/` represents a route
- No pages directory - all routing is file-system based in app/
- Uses next/font for automatic Geist font optimization
- Image optimization configured for external domains via `next.config.ts`

## Existing Guidance
See `AGENTS.md` for important Next.js version-specific warnings about breaking changes and deprecated APIs.