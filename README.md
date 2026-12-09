# DownTown Properties Ltd - Frontend

Welcome to the **DownTown Properties Ltd** frontend project! This project is built using **React**, **Vite**, and **Tailwind CSS** with additional libraries for smooth animations, carousels, and state management.

---

## 🎨 Theme Colors

The website uses a vibrant and modern color palette:

| Color Name | Hex Code |
|------------|----------|
| Primary Yellow | `#F9AE1A` |
| Sky Blue | `#96D9F9` |
| Golden Yellow | `#FCCA14` |
| Teal Blue | `#7CB8C4` |
| Coral Red | `#F37067` |

---

## 🚀 Project Setup

Follow these steps to get the project running locally:

### 1. Clone the Repository
```bash
# 1. Clone the repository
git clone https://github.com/FardinCSE25/ilabs360-frontend-react
admin http://192.168.10.33:8000

  /* CTA Button
            <div className="pt-6">
              <button className="group relative w-full lg:w-max bg-primary text-primary-foreground px-10 py-5  font-bold uppercase tracking-widest overflow-hidden transition-all hover:shadow-[0_0_30px_rgba(var(--primary),0.4)]">
                <span className="relative z-10 flex items-center justify-center gap-3">
                  <Headphones className="w-5 h-5" />
                  Get Premium Support
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </button>
            </div> */

cd DownTown-Properties-Ltd-Frontend

# 2. Install dependencies using Bun
bun install

# 3. Start the development server
bun run dev


# Start development server (default: http://localhost:5173)
bun run dev

# Build for production
bun run build

# Preview production build locally
bun run preview


# Here using this packages
bun add framer-motion
bun add lucide-react
bun add @reduxjs/toolkit react-redux
bun add swiper

# Here for npm user
npm install framer-motion lucide-react @reduxjs/toolkit react-redux swiper



DownTown-Properties-Ltd-Frontend/
├── src/
│   ├── components/     # Reusable UI components
│   ├── pages/         # Page components
│   ├── hooks/         # Custom React hooks
│   ├── utils/         # Utility functions
│   ├── store/         # Redux store configuration
│   └── App.jsx        # Main application component
├── public/            # Static assets
├── index.html         # HTML entry point
├── package.json       # Dependencies and scripts
└── vite.config.js     # Vite configuration
```

# ilabs360-frontend-react-redux
# React-Redux-Portfo

## Search, feeds, and offline support

The public web manifest is available at `/manifest.webmanifest`. Production builds
generate `/sitemap.xml` and `/feed.xml`; the sitemap contains the public static
routes and published blog posts, while the RSS feed contains published blog
posts. Set `VITE_API_URL` (or `VITE_API_BASE_URL`) to the Laravel API base URL at
build time so these generated files can include blog entries. If the API is
unavailable during the build, the build prints a warning and outputs the static
routes and an empty RSS channel. The production service worker caches the app
shell and same-origin static assets only; API responses and user data are never
cached. It is registered only in production.

## Google Analytics 4

Set `VITE_GA4_MEASUREMENT_ID` in the frontend build environment for the default
GA4 Measurement ID. Do not commit environment files. Analytics only runs after
the visitor opts in and the `/settings` API response explicitly includes
`google_analytics_enabled: true`. An admin-configured
`google_analytics_id` overrides the environment value and can be changed without
rebuilding the frontend.

The supplied value is retained in the ignored local `.env.local` file, but it
does not match the GA4 Measurement ID format (`G-` followed by letters and
digits), so the frontend intentionally will not load it. Replace it with the
exact valid Measurement ID from the GA4 web data stream before enabling
analytics.

This repository contains only the React frontend, not the Laravel/Filament
application. To control GA4 from Filament, add persisted `google_analytics_enabled`
and `google_analytics_id` settings in the Laravel admin and include those fields
in the existing `/settings` response. Keep analytics disabled by default. The
frontend does not send query strings, page titles, form values, or customer data
to Google Analytics; consent can be changed using the persistent Privacy
settings control.
