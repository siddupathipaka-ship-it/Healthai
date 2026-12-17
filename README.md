# HealthAI — Your Personal Health Companion

Bilingual (**English & Telugu**) AI-powered HealthTech web application built with React, Vite, Tailwind CSS, Firebase Authentication, Cloud Firestore, and server-side Google Gemini AI.

## Included Architecture

- **Frontend (`/src`, `/public`, `index.html`)**: Responsive white & light-green interface with AI Health Chat, Personal Dashboard, Symptom Guidance (India `112` / `108` emergency alerts), Medicine Manager, Daily Health Tracker with 7-day charts, Private Health Records, AI Diet Assistant, Consent Gate, Privacy & Terms, and Account Deletion.
- **Vercel Serverless Backend (`/api/*.ts` + `/server/aiHandlers.ts`)**:
  - `GET /api/health`
  - `POST /api/chat` (Server-Sent Events streaming via `@google/genai`)
  - `POST /api/guide` (Structured JSON Symptom & Diet guidance)
- **Standalone / Local Server (`server.ts`)**: Express + Vite server for local development (`npm run dev`) or Node hosting (`npm run build && npm start`).
- **Firebase Security (`/firestore.rules`, `/firebase-applet-config.json`, `/firebase-blueprint.json`)**: Strict verified per-user isolation rules.

---

## Deploying to Vercel

### Option A: Vercel CLI
```bash
npm install
npx vercel --prod
```

### Option B: GitHub + Vercel Dashboard
1. Push this extracted folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel automatically detects `vercel.json` (`framework: vite`, `buildCommand: npm run build`, `outputDirectory: dist`, and `/api/*.ts` Serverless Functions).
4. Add Environment Variable in **Vercel Project Settings → Environment Variables**:
   - `GEMINI_API_KEY` = your Google Gemini API key (free tier supported)
5. Click **Deploy**.

### Important Firebase Setup After Vercel Deployment
1. Open [Firebase Console](https://console.firebase.google.com/) for project `primordial-limiter-nf6vf`.
2. Go to **Authentication → Settings → Authorized domains** and add your Vercel domain (e.g., `your-app.vercel.app`) so Google Sign-In works on your live URL.
3. Under **Authentication → Sign-in method**, ensure **Email/Password** and **Google** are enabled.
4. Review `firestore.rules` before sharing publicly.

---

## Local Development

```bash
npm install
cp .env.example .env
# Add your GEMINI_API_KEY inside .env
npm run dev
```

App runs at `http://localhost:3000`.
