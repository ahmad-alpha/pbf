# Google OAuth & Stripe Integration Setup

## Google OAuth Setup

### 1. Create Google OAuth Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google+ API
4. Go to "Credentials" and create an OAuth 2.0 Client ID
5. Set Authorized JavaScript origins: `http://localhost:3000`
6. Set Authorized redirect URIs: 
   - `http://localhost:3000/api/auth/callback/google`
   - `http://your-production-domain.com/api/auth/callback/google`

### 2. Add Environment Variables

Create `.env.local` in the frontend folder:

```
GOOGLE_ID=your_client_id.apps.googleusercontent.com
GOOGLE_SECRET=your_client_secret
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=generate_with_openssl_rand_base64_32
```

Generate NEXTAUTH_SECRET:
```bash
openssl rand -base64 32
```

## Stripe Setup

### 1. Create Stripe Account

1. Go to [Stripe Dashboard](https://dashboard.stripe.com/)
2. Create an account and verify your email
3. Get your API keys from the Dashboard

### 2. Add Stripe Keys to Environment

```
STRIPE_PUBLIC_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
```

## Admin Email Whitelist

To restrict admin access, edit `src/lib/adminWhitelist.ts`:

```typescript
export const ADMIN_EMAILS = [
  'admin@pbf.com',
  'admin2@pbf.com',
];
```

Only users with these emails will be able to access `/admin` after logging in with Google OAuth.

## Testing

### Local Testing

1. Install dependencies:
```bash
npm install
```

2. Add `.env.local` with Google and Stripe test keys

3. Start dev server:
```bash
npm run dev
```

4. Test flow:
   - Go to login page
   - Click "Continue with Google"
   - Use a test account (must be in ADMIN_EMAILS for admin access)
   - Test checkout with Stripe test card: `4242 4242 4242 4242`

### Stripe Test Cards

- **Visa**: `4242 4242 4242 4242`
- **MasterCard**: `5555 5555 5555 4444`
- Any future expiry date
- Any 3-digit CVC

## Production Deployment

1. Use production Google OAuth credentials
2. Switch Stripe from test to live keys
3. Set `NEXTAUTH_URL` to your production domain
4. Generate new `NEXTAUTH_SECRET` for production
5. Use environment variables from your hosting provider (Vercel, Heroku, etc.)
