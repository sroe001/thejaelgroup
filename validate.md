# End-to-End Validation Workflow

This document outlines the validation process for The Jael Group website (React 19 + TypeScript + Vite + Express.js).

## Phase 1: Type Checking & Linting

### Run TypeScript Type Checking
```bash
npx tsc --noEmit
```

### Verify Tailwind CSS Configuration
```bash
npx tailwindcss --help
```

## Phase 2: Build Verification

### Build Frontend
```bash
npm run build:frontend
```

### Build API (TypeScript compilation)
```bash
npm run build:api
```

### Verify Production Build
```bash
npm run preview
```

## Phase 3: Development Server Tests

### Start Frontend Development Server
```bash
npm run dev
```

### Start API Development Server
```bash
npm run dev:api
```

### Start Both Servers
```bash
npm run dev:all
```

## Phase 4: Integration Tests

### Test HubSpot Token
```bash
node test-hubspot-token.js
```

### Verify Environment Variables
Ensure all required variables are set in `.env`:
- `HUBSPOT_ACCESS_TOKEN`
- `GMAIL_USER`
- `GMAIL_APP_PASSWORD`
- `GOOGLE_CALENDAR_ID`
- `GOOGLE_SERVICE_ACCOUNT_EMAIL`
- `GOOGLE_PRIVATE_KEY`
- `REACT_APP_HCAPTCHA_SITE_KEY`
- `HCAPTCHA_SECRET`

## Phase 5: Pre-Deployment Validation

### Run Deployment Checklist
See `PRE_DEPLOYMENT_CHECKLIST.md` for complete pre-deployment steps.

### Verify Vercel Configuration
```bash
npx vercel --prod
```

## Phase 6: Final Report

Generate a summary with:
- ✅ TypeScript type checking passed
- ✅ Frontend build successful
- ✅ API build successful
- ✅ Development servers operational
- ✅ HubSpot integration verified
- ✅ Environment variables configured
- ✅ Pre-deployment checklist complete

List any errors or warnings that occurred during validation.
