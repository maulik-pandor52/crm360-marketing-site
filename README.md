# CRM360 Marketing Website

CRM360 is a premium SaaS landing page for a modern CRM platform covering sales, HRMS, invoicing, integrations, reporting, and automation. The project is built with Next.js 15 App Router, TypeScript, Tailwind CSS, Framer Motion, and GSAP, with a focus on polished UI, responsive behavior, accessibility, SEO, and production readiness.

## Highlights

- Premium SaaS landing page for a CRM product
- Sticky responsive navbar with mobile menu
- Animated hero with CRM dashboard mockup, floating KPI cards, CTAs, and video modal
- Trusted-by marquee, feature cards, integrations grid, workflow timeline, dashboard preview, benefits, statistics, testimonials, pricing, FAQ, contact, and footer
- Functional contact form with React Hook Form, Zod validation, loading state, success state, and API route
- Functional newsletter signup with validation and API route
- GSAP ScrollTrigger animations with scoped cleanup and reduced-motion handling
- Framer Motion reveals, hover states, modal animation, accordion animation, and carousel behavior
- SEO metadata, Open Graph image route, Twitter cards, JSON-LD, favicon, robots config, and sitemap
- Responsive design for desktop, tablet, and mobile screens

## Tech Stack

- Next.js 15 App Router
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion
- GSAP + ScrollTrigger
- Lucide React
- React Hook Form
- Zod
- ESLint

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open the app:

```text
http://localhost:3000
```

## Environment Variables

Create a `.env.local` file when you need deployment-specific URLs:

```env
NEXT_PUBLIC_SITE_URL=https://crm360.io
NEXT_PUBLIC_DEMO_VIDEO_URL=https://www.youtube.com/watch?v=YOUR_VIDEO_ID
```

`NEXT_PUBLIC_DEMO_VIDEO_URL` also supports local files placed in `public`, for example:

```env
NEXT_PUBLIC_DEMO_VIDEO_URL=/videos/demo.mp4
```

## Available Scripts

```bash
npm run dev
npm run lint
npm run typecheck
npm run build
npm run start
```

## Production Checks

Before submission or deployment, run:

```bash
npm run lint
npm run typecheck
npm run build
```

## Project Structure

```text
app/
  api/
    contact/route.ts
    newsletter/route.ts
  globals.css
  icon.png
  layout.tsx
  opengraph-image.tsx
  page.tsx
  sitemap.ts
components/
  landing-page.tsx
  sections/
    benefits.tsx
    contact.tsx
    dashboard-preview.tsx
    faq.tsx
    features.tsx
    footer.tsx
    hero.tsx
    integrations.tsx
    navbar.tsx
    pricing.tsx
    stats.tsx
    testimonials.tsx
    trusted-by.tsx
    workflow-timeline.tsx
  ui/
    animated-counter.tsx
    button.tsx
    cursor-spotlight.tsx
    glass-card.tsx
    motion-provider.tsx
    reveal.tsx
    scroll-progress.tsx
    section-heading.tsx
hooks/
  use-gsap.ts
lib/
  site-data.ts
  utils.ts
  validation.ts
public/
  avatars/
```

## Key Implementation Details

### Forms

The contact form uses React Hook Form and Zod validation. Submissions are posted to `app/api/contact/route.ts`, which validates the request and returns a success response. The newsletter form follows the same pattern through `app/api/newsletter/route.ts`.

### Animations

Framer Motion handles hero reveals, card motion, hover effects, FAQ accordion behavior, the video modal, and testimonial carousel motion. GSAP powers ScrollTrigger-based parallax, section reveals, connector animation, horizontal workflow movement, dashboard reveals, floating hero cards, and animated counters.

Animations respect `prefers-reduced-motion` through the global Motion config, CSS fallback rules, and GSAP setup options.

### SEO

The project includes metadata in `app/layout.tsx`, a generated Open Graph image in `app/opengraph-image.tsx`, a favicon at `app/icon.png`, JSON-LD structured data, robots metadata, Twitter cards, canonical URL support, and `app/sitemap.ts`.

### Accessibility

The project includes semantic sections, labeled forms, validation states, keyboard-friendly FAQ controls, responsive mobile navigation ARIA attributes, focus-visible styles, a focus-managed video modal, and reduced-motion support.

## Deployment

The project is ready for Vercel or any platform that supports Next.js.

For Vercel:

1. Push the project to a Git repository.
2. Import the repository in Vercel.
3. Add environment variables if needed.
4. Deploy with the default Next.js settings.

## Brand Palette

```text
Primary:   #2563EB
Secondary: #06B6D4
Accent:    #8B5CF6
Background:#F8FAFC
Text:      #0F172A
```
