# PlacementOS Realtime

A 60-day placement prep tracker built with React + Vite.

It includes:
- A day-by-day 60-day roadmap
- Daily checklist from 6:00 AM to 10:30 PM
- DSA picks, revision queue, Python drills, and notes
- Auto-saving progress in local storage
- Optional Firebase sync across devices

## Local Run

```bash
npm install
npm run dev
```

## Where Data Is Stored

By default, progress is saved in browser `localStorage`.

Key used:

```txt
placementos_react_progress_v1
```

If Firebase env vars are added, progress is also synced to Firestore in:

```txt
placementProgress/single-user-progress
```

## Firebase Setup

1. Create a Firebase project.
2. Enable Firestore Database.
3. Copy `.env.example` to `.env`.
4. Fill these values:

```bash
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

5. Restart the dev server.

If these values are missing, the app still works with local-only storage.

## Deploy To Vercel

Recommended if you want the easiest deploy.

1. Push `placementos-realtime` to GitHub.
2. Import the repo into Vercel.
3. Framework preset: `Vite`.
4. Root directory: `placementos-realtime` if this is a monorepo/project folder.
5. Build command:

```bash
npm run build
```

6. Output directory:

```txt
dist
```

7. Add Firebase env vars in Vercel only if you want cross-device sync.
8. Deploy.

## Deploy To GitHub Pages

1. Update `homepage` in `package.json`:

```txt
https://YOUR_GITHUB_USERNAME.github.io/placementos-realtime
```

2. Build for GitHub Pages:

```bash
npm run build:gh
```

3. Deploy:

```bash
npm run deploy
```

4. In GitHub repo settings, enable Pages from the `gh-pages` branch.

## Pre-Deploy Checklist

Run these before deployment:

```bash
npm run build
npm run lint
```

Then manually check:
- Start the 60-day plan
- Mark one checklist item done
- Refresh the page
- Confirm progress stays
- Confirm the selected day updates correctly

## Notes

- The app is configured for single-user mode.
- `Start 60-Day Plan` starts Day 1 from tomorrow.
- Without Firebase, progress stays on the same browser/device only.
