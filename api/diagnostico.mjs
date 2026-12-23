export default function handler(req, res) {
  const e = process.env;

  if (e.VERCEL_ENV !== 'preview' ||
      e.VERCEL_GIT_COMMIT_REF !== 'feature/club') {
    return res.status(404).end();
  }

  res.setHeader('Cache-Control', 'no-store');

  const comprobar = {
    RK_STRIPE_CLUB_ID: !!e.RK_STRIPE_CLUB_ID,
    RK_APP_ORIGIN: e.RK_APP_ORIGIN?.startsWith('https://'),
    STRIPE_SECRET_KEY: e.STRIPE_SECRET_KEY?.startsWith('sk_test_'),
    STRIPE_WEBHOOK_SECRET: e.STRIPE_WEBHOOK_SECRET?.startsWith('whsec_'),
    SUPABASE_SERVICE_ROLE_KEY: e.SUPABASE_SERVICE_ROLE_KEY?.startsWith('sb_secret_'),
    VITE_SUPABASE_URL: !!e.VITE_SUPABASE_URL,
    VITE_SUPABASE_ANON_KEY: !!e.VITE_SUPABASE_ANON_KEY
  };

  return res.json(comprobar);
}
