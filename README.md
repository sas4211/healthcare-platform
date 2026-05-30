# Healthcare Reimagined

A premium healthcare telemedicine platform built with Next.js, featuring 3D animations and a cinematic user experience.

## Overview

Healthcare Reimagined provides medical care online—simple, direct, and led by licensed practitioners. No waiting rooms. No unnecessary steps. Just care that works.

## Features

- **Cinematic 3D Experience**: Animated gradient backgrounds and floating particles create an immersive feel
- **Doctor-Led Care**: Licensed physicians provide personalized medical evaluations and supervision
- **Affordable Access**: Compounded GLP-1 medications starting at accessible rates
- **Telehealth Convenience**: Online consultations, prescription management, and home delivery
- **Evidence-Based**: Treatments backed by scientific data using proven GLP-1 compounds
- **Transparency & Safety**: Clear pricing, thorough screening, and ongoing monitoring
- **Fully Responsive**: Optimized for mobile, tablet, and desktop viewing
- **Smooth Animations**: Custom CSS animations for smooth transitions
- **Real Human Imagery**: Authentic photos of medical professionals and patients to build trust

## Pages

- `/` - Homepage with hero section, 3D experience, feature overview, and trust badges
- `/about` - Our story, medical approach, patient benefits, and care team introductions
- `/services` - Detailed service offerings, how it works (4-step process), and differentiation
- `/get-started` - Eligibility check, pricing, real patient testimonials with images, and enrollment

## Technology Stack

- **Framework**: Next.js 14 (App Router, TypeScript)
- **Styling**: Tailwind CSS with custom animations and glass morphism
- **3D Graphics**: Three.js with custom shader effects for animated backgrounds
- **Animations**: Custom CSS animations for smooth transitions and hover effects
- **Images**: Next.js Image optimization with Unsplash for real human photos
- **Icons**: Custom emoji illustrations
- **Deployment**: Optimized for Vercel

## Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Run development server: `npm run dev`
4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Customization

- Modify colors in `src/app/globals.css` by adjusting the CSS variables
- Update content in each page's respective file in `src/app/`
- Adjust 3D effects in the `useEffect` hook in `src/app/page.tsx`
- Replace Unsplash image URLs in `src/app/about/page.tsx` and `src/app/get-started/page.tsx` with your own photos

## License

This project is for educational and demonstration purposes.

---
Built with Next.js and a passion for accessible healthcare.