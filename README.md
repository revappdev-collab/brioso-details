# Brioso Detail LLC — Book an Appointment

Native-feeling mobile UI for private aircraft detailing (TanStack Start + React + Nitro).

## Local development

```bash
npm install
npm run dev
```

- App: http://localhost:8080/
- Phone frame: http://localhost:8080/preview.html

## Production build

```bash
npm run build
npm start
```

Build output: `.output/` (Nitro).

## Deploy on Vercel

1. Push this repo to GitHub.
2. In Vercel → **Add New Project** → import the repo.
3. Leave Framework Preset as **TanStack Start** (auto-detected).
4. Build Command: `npm run build` (default).
5. Install Command: `npm install` (default).
6. Deploy.

No environment variables are required for the UI mock.

Demo login: `michael.carter@example.com` / `demo1234`
