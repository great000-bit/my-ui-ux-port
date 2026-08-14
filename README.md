# Great Emman Wori — UI/UX Portfolio

An editorial product-design portfolio for Great Emman Wori, built around WaContacts, AdsFirr and Whazzonline Vendor Onboarding.

## Stack

Vite, React, TypeScript, React Router, Tailwind CSS, Motion, React Helmet Async, Zod and Lucide React.

## Development

```bash
npm install
npm run dev
```

Validation commands:

```bash
npm run typecheck
npm run lint
npm run test
npm run build
```

## Structure

- `src/components` — shared layout, motion and case-study primitives
- `src/pages` — route-level page compositions
- `src/data` — published project metadata
- `src/assets/projects` — verified project exports
- `docs/ASSET-REQUIREMENTS.md` — exact Figma exports still required

## Deployment

The production domain is `https://greatemmanwori.cv`. `vercel.json` provides the SPA fallback needed for direct route refreshes. The application has no required environment variables in its current form.
