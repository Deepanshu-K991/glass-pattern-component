## Glass Pattern

A modern Next.js app showcasing a glassmorphism UI with hover‑driven background imagery and category cards (Forex, Commodities, Stocks, Indices, Crypto).

### Features
- **Glassmorphism UI**: Semi‑transparent cards with blur and smooth hover transitions.
- **Interactive background**: Background image updates on card hover.
- **Zero-config fonts**: Uses `next/font` with Geist Sans and Mono.
- **Fast dev**: Turbopack enabled for quick HMR.

### Tech stack
- **Framework**: Next.js 15.x (App Router)
- **Runtime**: React 19.x
- **Styling**: CSS Modules + global CSS
- **Linting**: ESLint (Next core‑web‑vitals)

### Quick start
Prerequisites: Node.js 18.18+ (Node 20 LTS recommended) and npm.

```bash
# install dependencies
npm install

# start dev server (http://localhost:3000)
npm run dev

# production build & start
npm run build
npm start

# lint
npm run lint
```

### Scripts
- `dev`: `next dev --turbopack`
- `build`: `next build`
- `start`: `next start`
- `lint`: `next lint`

### Project structure
```
glass-pattern/
  public/                 # Static assets (images, icons)
  src/app/                # App Router pages and layout
    layout.js             # Root layout, fonts, metadata
    page.js               # Home page with interactive cards
    globals.css           # Global styles and CSS variables
  eslint.config.mjs       # ESLint (Flat config using Next preset)
  jsconfig.json           # Path aliases ("@/*" → "./src/*")
  next.config.mjs         # Next.js config (image remotePatterns)
  package.json            # Scripts and dependencies
```

### Configuration
- **Image domains** (`next.config.mjs`):
  - Allowed hosts: `flagcdn.com`, `versus.trade`.
  - If you add images from new domains, add them to `images.remotePatterns`.
- **Path alias** (`jsconfig.json`):
  - Import from `@/` to reference files under `src/` (e.g., `@/app/page`).
- **Fonts**: Configured in `src/app/layout.js` via `next/font/google` (Geist).

### Development tips
- The main UI is in `src/app/page.js` and `src/app/page.module.css`.
- Global theme variables are in `src/app/globals.css` (`--background`, `--foreground`, etc.).
- To tweak the hover background images, edit the assets under `public/` and the mapping in `getBackgroundImage()` in `page.js`.

### Deployment
- Recommended: deploy to Vercel. After pushing to a Git repo, import the project in Vercel.
- Environment variables are not required for the current setup.

### FAQ
- **Why are external images not loading?** Ensure the host is added to `images.remotePatterns` in `next.config.mjs`.
- **CSS not applying to a component?** Check whether styles live in `globals.css` vs `page.module.css` and that class names match.

### License
This project’s license is not specified. If you plan to open‑source it, add a `LICENSE` file (e.g., MIT). For private/internal use, keep this section as is or update accordingly.
