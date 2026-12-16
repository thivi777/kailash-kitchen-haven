# Kailash Kitchen Admin

This is the separate, password-protected admin app. Deploy it as its own Vercel
project so the admin dashboard stays separate from the customer storefront.

## Deploy to Vercel

1. Import the repository into Vercel and set **Root Directory** to
   `kailash-kitchen-admin`.
2. Keep the framework set to **Next.js** and the build command as `npm run build`.
3. Add these environment variables in the Vercel project settings for Production
   (and Preview if needed):
   - `NEXT_PUBLIC_API_URL`: the public base URL of the deployed backend, with no
     trailing slash (for example, `https://api.example.com`).
   - `NEXT_PUBLIC_STOREFRONT_URL`: the public storefront URL, with no trailing
     slash.
4. Add the deployed admin URL to the backend's `CORS_ORIGINS` list, then restart
   or redeploy the backend.
5. Deploy the project and open its Vercel URL. Sign in with an admin account
   configured on the backend.

Product changes made in this admin app are saved by the backend and appear on
the storefront. Image uploads are not stored by this app; use an existing
storefront image path (such as `/images/product-photo.jpg`) or a publicly
accessible image URL.

For local development, copy `.env.example` to `.env.local` and set the API and
storefront URLs for your local services.
