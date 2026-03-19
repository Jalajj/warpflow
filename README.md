# WarpFlow Website

A high-converting marketing website for WarpFlow, a boutique AI automation and marketing systems agency.

## Tech Stack

- **Next.js 14** - App Router for optimal performance
- **React 18** - Latest React features
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations and interactions
- **Lucide React** - Beautiful, consistent icons

## Brand Colors

| Role | Hex |
|------|-----|
| Primary (Cyan) | #00B4D8 |
| Background | #0A1628 |
| Surface/Card | #112244 |
| Border | #1E3A6E |
| Text Primary | #FFFFFF |
| Text Muted | #94A3B8 |
| Accent Gold | #F59E0B |
| Success Green | #10B981 |

## Getting Started

### Install Dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### Run Development Server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/
│   ├── globals.css       # Global styles and Tailwind directives
│   ├── layout.tsx        # Root layout with fonts and metadata
│   └── page.tsx          # Main landing page
└── components/
    └── sections/
        ├── Navbar.tsx        # Sticky navigation
        ├── Hero.tsx          # Hero section with animations
        ├── Problem.tsx       # Problem statement
        ├── Services.tsx      # Three service categories
        ├── HowItWorks.tsx    # 5-step process timeline
        ├── Pricing.tsx       # Three-tier pricing
        ├── Results.tsx       # Metrics and testimonials
        ├── WhyWarpFlow.tsx   # Value proposition
        ├── TechStack.tsx     # Technologies and integrations
        └── Footer.tsx        # Footer with CTA
```

## Sections

1. **Navbar** - Sticky navigation with blur backdrop
2. **Hero** - Animated hero with workflow visualization
3. **Problem** - Four pain points in 2x2 grid
4. **Services** - Three automation categories
5. **How It Works** - 5-step process timeline
6. **Pricing** - Three-tier pricing (Starter, Growth, Enterprise)
7. **Results** - Metrics and testimonials
8. **Why WarpFlow** - Six reasons to choose WarpFlow
9. **Tech Stack** - Technologies and integrations
10. **Footer** - Contact info and links

## Deployment

The site is ready for Vercel deployment. Connect your GitHub repository and Vercel will automatically build and deploy.

### Manual Deployment

```bash
npm run build
# The .next folder contains the production build
```

## Features

- Fully responsive design (mobile-first)
- Smooth scroll navigation
- Framer Motion animations
- Intersection Observer for scroll-triggered animations
- Dark mode design (primary)
- Accessible components
- Optimized for performance

## Customization

### Colors

Edit `tailwind.config.ts` to customize brand colors:

```typescript
colors: {
  brand: {
    cyan: "#00B4D8",
    navy: "#0A1628",
    surface: "#112244",
    border: "#1E3A6E",
    muted: "#94A3B8",
    gold: "#F59E0B",
    success: "#10B981",
  },
}
```

### Typography

The site uses Inter from Google Fonts. To change, update `src/app/layout.tsx`.

## License

© 2024 WarpFlow. All rights reserved.
