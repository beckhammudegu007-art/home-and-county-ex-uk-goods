# Ex-UK Store - Static Site for GitHub Pages

This repository contains a static version of the Ex-UK Store e-commerce platform, configured for deployment on GitHub Pages.

## Deployment

The site is automatically deployed to GitHub Pages via GitHub Actions workflow:
- Builds the Next.js frontend as static HTML/CSS/JS
- Deploys to the `gh-pages` branch
- Available at: `https://[username].github.io/ex-uk-store/`

## Features

- Responsive design with Tailwind CSS
- Interactive components with Framer Motion
- Dark/light mode toggle
- Product catalog with categories
- Flash sales with countdown timers
- Navbar with search and cart functionality
- All content is static (no backend required)

## Local Development

To run locally for development:
```bash
# Install dependencies
npm install
npm install --prefix frontend

# Start development server
npm run dev
```

To build for production/static export:
```bash
npm run export
```
This generates static files in `frontend/out/` directory.

## Configuration

The site is configured for GitHub Pages via:
- `next.config.js`: Sets `output: 'export'` and assetPrefix/basePath for GitHub Pages
- `.github/workflows/deploy.yml`: GitHub Actions workflow for automatic deployment
- `frontend/.nojekyll`: Prevents Jekyll processing on GitHub Pages

## Note

This is a static frontend-only version. The original backend functionality (API calls, database, etc.) has been replaced with mock data embedded in the frontend for demonstration purposes.