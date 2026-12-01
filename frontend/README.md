# DAYFLOW AI frontend

## Supabase configuration

Set these Vite environment variables for local development and in the
deployment platform:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`

For Vercel, add both under **Project Settings → Environment Variables** and
redeploy. These values are required at build time because Vite embeds them in
the frontend bundle.

Use `.env.example` as a template for local configuration. Do not commit real
environment files.
