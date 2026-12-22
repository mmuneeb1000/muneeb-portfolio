# Muneeb Portfolio Starter

A dark, minimal portfolio starter built with React, TypeScript, Vite and Tailwind CSS v4. The visual styling uses custom CSS for precise control; Tailwind is configured and ready for utility classes. The interface deliberately avoids decorative iconography and generic AI-style visuals.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Before publishing

1. Update `hello@yourdomain.com` in `src/App.tsx` and `src/components/Navbar.tsx`.
2. Review project descriptions, stack labels, URLs and images in `src/data/projects.ts`.
3. Replace the sample project preview images with real screenshots of your work. These sample images are temporary remote Unsplash images.
4. Verify the availability label and professional positioning.
5. Update the page title and description in `index.html`.

## Deploy to Vercel

Push the project to GitHub, import the repository in Vercel, and use the default Vite settings:

- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

No environment variables are required for this starter.
