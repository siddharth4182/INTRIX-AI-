# Image generation setup

The designer uses Replicate's FLUX.1 Kontext Pro image-editing model through a Supabase Edge Function. The browser never receives the Replicate API token.

## Configure and deploy

1. Create a Supabase project and a Replicate account with API access to `black-forest-labs/flux-kontext-pro`.
2. Add the Supabase project URL and public anon key to the local `.env.local` file:

   ```text
   VITE_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
   VITE_SUPABASE_ANON_KEY=YOUR_PUBLIC_ANON_KEY
   ```

3. Install and authenticate the Supabase CLI, then link this folder to the project.
4. Apply the database migration and deploy the Edge Function:

   ```powershell
   supabase db push
   supabase functions deploy interior-redesign
   ```

5. In Supabase Dashboard → Edge Functions → Secrets, set `REPLICATE_API_TOKEN` to the Replicate API token. Supabase provides `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` to Edge Functions.
6. Restart the Vite dev server after setting `.env`.

The Edge Function creates a private temporary Storage bucket on first use, removes each uploaded source image after its model request completes, and enforces a limit of 30 requests per IP address per UTC day (two full 15-design runs). Generated images are returned from Replicate and should be downloaded promptly; provider-hosted output links are temporary.

The user's image is sent to Supabase Storage temporarily and to Replicate for generation. FLUX Kontext uses the source image as an editing reference; this integration does not provide hard ControlNet depth/canny locks or automated room-architecture validation. Generative models cannot guarantee that every architectural detail remains unchanged. Review generated concepts carefully.
