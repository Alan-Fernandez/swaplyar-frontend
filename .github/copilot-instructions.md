# SwaplyAr Frontend - Copilot Instructions

## Project Overview

**SwaplyAr** is a Next.js 14 fintech platform for converting PayPal balance to Argentine bank transfers (ARS). The core feature: PayPal USD → Argentine Bank Account ARS in three steps. The application uses **Spanish localization** (`/es/*` routes) as the primary language.

## Architecture Patterns

### 1. Routing & Navigation
- **Next.js App Router** with localized routes (`/es/*`)
- Protected routes (auth), admin routes, and public routes defined in `config/routes/index.ts`
- **Middleware protection** (`middleware.ts`): validates auth status, enforces role-based access (user vs admin), and redirects appropriately
- **NextAuth.js v5** manages authentication with email verification via OTP codes
- **Key insight**: Route protection logic is complex—check `middleware.ts` before modifying redirect flows

### 2. State Management (Zustand)
- Global state stored in `store/` using **Zustand** (lightweight, type-safe)
- **Naming convention**: Store files ending with `Store.tsx` or `useXxxStore.tsx` (e.g., `useSystemStore.tsx`, `exchangeRateStore.tsx`)
- **Pattern**: Stores combine data + actions (e.g., `setSelectedSendingSystem`, `resetToDefault`)
- **LocalStorage persistence**: Many stores sync state with localStorage (exchange rates, system selection, verification data)
- **Key stores**:
  - `useSystemStore`: Tracks PayPal/Bank system selection
  - `exchangeRateStore`: Manages live exchange rates (USD/ARS, EUR/BRL, etc.)
  - Auth stores: `codeVerificationStore`, `emailVerificationStore`, `authViewStore`

### 3. Server Actions & API Integration
- `actions/` folder contains **Server Actions** (Next.js) for API calls to backend
- **Organized by domain**: `auth/`, `request/`, `transactions/`, `blogs/`, etc.
- Actions fetch from `process.env.NEXT_PUBLIC_BACKEND_URL`
- **Error handling pattern**: Actions throw custom errors (e.g., `InvalidCredentials`); UI catches and displays via modals/alerts
- Backend integration points: authentication, exchange rates, transaction history, blog content

### 4. Component Structure
- `components/` organized by feature/domain (not generic utility patterns)
- Folder structure: `auth/`, `profile/`, `request/`, `blog/`, `ui/` (reusable), `modals/`
- **Prop composition**: Components accept `setShow` callbacks, `className` overrides, and theme awareness
- **TypeScript**: Strong typing with custom types in `types/` (e.g., `System`, `ConfigRoutes`)
- **Theme support**: `useDarkTheme` hook from `ui/theme-Provider/themeProvider` for dark/light mode

### 5. Styling
- **Tailwind CSS** primary (with PostCSS plugins: nested, functions, purgecss)
- **Responsive breakpoints**: Mobile-first; use `sm:`, `md:` prefixes
- **Custom colors**: Extended in `tailwind.config.ts` with custom gradients/backgrounds
- **Conditional classes**: Use `cn()` utility from `lib/utils.ts` for class merging
- **Material UI (MUI) components** used selectively alongside Tailwind
- **Dark mode**: Configured with `darkMode: 'class'` in Tailwind config

## Developer Workflows

### Build & Development
```bash
npm run dev          # Start Next.js dev server (--turbo enabled)
npm run build        # Production build
npm run lint         # ESLint check
npm run tsc          # TypeScript check (no emit)
npm run format       # Prettier format
npm start            # Run production server
```

### Code Quality
- **Linting**: ESLint configured for React/Next.js best practices
- **Formatting**: Prettier with Tailwind CSS plugin (class order)
- **Commit linting**: Git commit msg validation via `commitlint.config.js`
- **Pre-commit hooks**: Husky installed; check `.husky/` for hooks

### Environment Setup
- Required env vars in `.env.local`: `NEXT_PUBLIC_BACKEND_URL`, `NEXT_PUBLIC_VALUE_TRANSACTIONS`, NextAuth secrets
- See `docs/env-notes-auth.md` and `docs/setup.md` for configuration details
- Cloudinary integration for image storage (remote patterns in `next.config.mjs`)

## Project-Specific Patterns

### 1. Authentication Flow
- **Email-OTP based**: User enters email → receives OTP → validates with backend → gets JWT tokens
- `auth.config.ts` defines NextAuth providers: Credentials (OTP), GitHub, Google
- Tokens stored in NextAuth session; refreshed on expiration
- Role-based access: users get 'user' role, some get 'admin' role
- **Key file**: `auth.config.ts` + `lib/auth/` utilities

### 2. Exchange Rate Updates
- Rates fetched from multiple sources (USD/ARS, EUR/BRL, USD/EUR)
- **Polling pattern**: `exchangeRateStore` has `startUpdatingRates()` / `stopUpdatingRates()` methods
- Rates cached in localStorage with 10-minute expiration
- Used globally for transaction calculations

### 3. Transaction Flow (PayPal → Bank)
- **Multi-step process**: Amount input → Conversion confirmation → Bank details → Final submission
- State stored in `stateStepperStore` for step tracking
- PayPal integration via `@paypal/react-paypal-js` library
- Modal-based UI for step progression
- Transaction history/status in separate stores (`transactionModalStorage`, related actions)

### 4. Blog System (Decoupled)
- Blog is independent subsystem (`/es/blog/*`)
- Blog posts fetched via server actions in `actions/blogs/`
- Dynamic routes: `/es/blog/[slug]-[id]` pattern
- Blog store: `useBlogStore.tsx` + hook `useFetchBlogs/` for data fetching
- Slug format: post title slugified with ID appended

### 5. Form Handling
- **react-hook-form** for complex form validation (e.g., auth, transactions)
- Custom `Input`, `Select`, `Textarea` components in `components/ui/`
- Form state managed locally or via Zustand depending on complexity
- Verification flows (email, code) use dedicated stores + modals

## Critical Integration Points

### Backend Communication
- All API calls routed through server actions in `actions/`
- Base URL: `process.env.NEXT_PUBLIC_BACKEND_URL`
- Authentication: Include JWT token from NextAuth session in headers
- Error responses: Backend returns status codes (400, 401, 403) with error messages

### NextAuth Configuration
- Providers configured in `auth.config.ts`
- Callbacks for JWT/session enrichment (attach roles, tokens)
- Middleware enforces route protection before component render
- Session includes: `user.email`, `user.fullName`, `user.role`, `user.profile` (extended fields)

### Cloudinary Images
- Remote images allowed from: `res.cloudinary.com`, `upload.wikimedia.org`, `media.licdn.com`
- Configured in `next.config.mjs`
- Used for blog posts, banners, user avatars

## Code Conventions

- **Naming**: Components PascalCase (e.g., `InfoCard.tsx`), stores with `Store` or `use` prefix
- **File organization**: Feature-based folders, not file-type-based
- **Types**: Define in `types/` or colocated with usage if domain-specific
- **Hooks**: Custom hooks in `hooks/` or colocated in `components/` if component-specific
- **Constants**: Use `data/` folder for mock data and configuration
- **Translations**: Currently Spanish-only; i18n not yet implemented (plan ahead if expanding languages)

## Common Tasks

### Adding a New Page
1. Create route in `app/es/[feature]/page.tsx`
2. Wrap with auth protection if needed (add to `configRoutes.protectedRoutes`)
3. Create domain-specific component in `components/[feature]/`
4. Use Zustand stores for shared state
5. Import layout/animations from `components/ui/animations/`

### Adding a Form
1. Use `react-hook-form` with custom Input/Select components
2. Create server action in `actions/[domain]/`
3. Connect to backend via `NEXT_PUBLIC_BACKEND_URL`
4. Store form state in Zustand if multi-step or shared across pages
5. Handle errors with SweetAlert2 modals

### Styling a Component
1. Use Tailwind classes; responsive breakpoints first (`sm:`, `md:`)
2. Merge conflicting classes with `cn()` utility
3. Extend custom colors/sizes in `tailwind.config.ts` if needed
4. Test dark mode with `useDarkTheme` hook

## Critical Rules

### ⚠️ NEVER Create Documentation Files
- **NEVER create `.md` files, documentation files, or plan files**
- Do not create `PLAN_*.md`, `README_*.md`, or any markdown documentation
- Implement changes directly in code without documentation files
- If you need to communicate complex changes, use code comments or commit messages

## Gotchas & Important Notes

1. **Middleware complexity**: Route redirects (auth → page, logged-in → redirect, admin check) have specific logic. Test middleware changes thoroughly.
2. **Rate expiration**: Exchange rates expire every 10 minutes; ensure UI handles loading states during refresh.
3. **NextAuth session**: Changes to user profile require session callback update in `auth.config.ts`.
4. **Dark mode**: Not all components fully support dark mode; check `useDarkTheme()` usage before assuming dark styles exist.
5. **Spanish routes mandatory**: All user-facing routes must be under `/es/*`; breaking this breaks navigation and SEO.
6. **Environment secrets**: NextAuth requires `NEXTAUTH_SECRET`, `NEXTAUTH_URL`; missing these breaks auth entirely.

## Documentation References

- `docs/overview.md` - Project vision
- `docs/setup.md` - Local development setup
- `docs/technologies.md` - Tech stack details
- `docs/project-structure.md` - Detailed folder organization
- `docs/routes.md` - Route listing
- `docs/paypal.md` - PayPal integration specifics
- `docs/contributing.md` - Contribution guidelines
- `docs/deployment.md` - Vercel deployment process
