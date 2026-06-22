# HIGH HQ Marketplace Website - PRD

## Original Problem Statement
Recreate the landing page for HIGH HQ, a South African home improvement marketplace that connects homeowners with verified service professionals. UI recreation task based on a master reference screenshot, with HIGH HQ branding and color palette.

## Brand & Design System
- **Primary Green**: #AECB6D
- **Dark Navy**: #1C2229
- **Text**: #111827
- **Secondary Text**: #6B7280
- **Border**: #E5E7EB
- **Background**: #FFFFFF / #FAFAFA
- **Style**: Minimal, clean, premium SaaS feel (Airbnb / Thumbtack / Houzz inspired)

## Architecture
- Frontend-only landing page (React + shadcn/ui + custom CSS)
- Mock data for services, professionals, testimonials
- Animated mascot video served from uploaded asset URL

## Sections Implemented (in order)
1. Sticky Header (logo, nav, Login, Get Quotes CTA)
2. Hero (two-column: headline + search bar + CTAs + trust indicators | animated mascot video)
3. Statistics Row (4 metrics: 2500+, 18,500+, 4.8/5, 20+)
4. Our Services (6 service cards: Plumbing, Electrical, Painting, Roofing, Renovations, Handyman)
5. How It Works (4 steps)
6. Featured Professionals (3 pro cards)
7. Testimonials (dark navy bg, 2 cards)
8. 5-Point Pro Verification
9. CTA Banner (green card)
10. Footer (dark navy, 4 columns + social)

## What's Been Implemented (2026-12)
- Full landing page recreation at `/app/frontend/src/pages/Home.jsx`
- Custom styling at `/app/frontend/src/styles/Home.css`
- App routing updated in `App.js`
- Animated mascot video integrated in hero right column
- Search bar added in hero section (user-requested addition)
- Responsive design for tablet & mobile

## Prioritized Backlog
- P1: Wire `Get Quotes` flow to a real form / backend submission
- P1: Build out individual service detail pages (`/services/:slug`)
- P2: Contractor onboarding flow ("Become a Contractor")
- P2: Authentication (Login)
- P2: Featured professionals data from backend
- P3: Testimonials carousel
- P3: Newsletter signup in footer
