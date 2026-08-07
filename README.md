# CodeLens

Paste a code snippet, pick a language, and get an AI-generated review back:
bugs, suggested improvements, a complexity estimate, and a plain-English
summary. Built with Next.js (App Router), Tailwind, Zustand, and the OpenAI API.

## Getting Started

Install dependencies and create your local env file:

```bash
npm install
cp .env.example .env.local
```

Put a real OpenAI key in `.env.local` (see `.env.example`), then run the dev
server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

Other scripts:

```bash
npm run build   # production build
npm start       # serve the production build
npm run lint    # eslint
npm test        # jest
```

## Environment variables

| Name             | Required | Where it's used                                                            |
| ---------------- | -------- | -------------------------------------------------------------------------- |
| `OPENAI_API_KEY` | yes      | `src/lib/openai.ts`, read server-side only inside the `/api/analyze` route. |

The key is only ever read on the server. Do **not** rename it to
`NEXT_PUBLIC_OPENAI_API_KEY` — that would inline the secret into the browser
bundle and expose it to anyone who loads the page.

## Deploying to a live URL

CodeLens is a Next.js app with one server route (`/api/analyze`), so it needs a
host that runs server-side code. A static-only host (GitHub Pages, plain S3)
will serve the UI but every analysis request will 404.

### Vercel (recommended)

Zero extra configuration — `vercel.json` in this repo is already set up.

1. Push this repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new), import the repository, and
   accept the detected "Next.js" framework preset.
3. Before clicking **Deploy**, open **Environment Variables** and add
   `OPENAI_API_KEY` with your real key. Apply it to Production, Preview, and
   Development.
4. Deploy. You'll get a live URL like `https://codelens-<hash>.vercel.app`.

Every later push to `main` redeploys production automatically, and every pull
request gets its own preview URL.

If you prefer the CLI:

```bash
npm i -g vercel
vercel login
vercel link
vercel env add OPENAI_API_KEY production
vercel --prod
```

To use a custom domain, add it under **Project → Settings → Domains** and point
your registrar's DNS at the records Vercel shows you.

### Netlify

Works too, via the official Next.js runtime:

1. Import the repo at [app.netlify.com](https://app.netlify.com).
2. Build command `npm run build`, publish directory `.next`.
3. Add `OPENAI_API_KEY` under **Site configuration → Environment variables**.

### Render / Railway / Fly.io (long-running Node server)

Useful if you'd rather run a persistent server than serverless functions — it
also makes in-process rate limiting practical.

- Build command: `npm install && npm run build`
- Start command: `npm start`
- Set `OPENAI_API_KEY` in the service's environment settings.
- Bind to the platform's injected `PORT` if required: `next start -p $PORT`.

### Before you share the URL publicly

`/api/analyze` calls the OpenAI API on your key with no auth and no throttling,
so anyone who finds the URL can spend your credits. At minimum:

- Set a spending cap on your OpenAI account.
- Add rate limiting to `src/app/api/analyze/route.ts` (there's already a `TODO`
  marking the spot) — e.g. `@upstash/ratelimit` keyed on IP.
- Consider capping the accepted `code` length in the route handler.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying)
