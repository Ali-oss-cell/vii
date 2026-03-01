export default function AdminSettingsPage() {
  return (
    <div>
      <h2 className="text-2xl font-semibold text-white mb-2">Settings</h2>
      <p className="text-white/50 text-sm mb-6">
        Configure analytics, SEO, and site options. Connect Vercel Analytics,
        Google Search Console, or other services here.
      </p>
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 max-w-lg">
        <h3 className="text-sm font-medium text-white mb-2">Admin credentials</h3>
        <p className="text-xs text-white/40">
          Set ADMIN_EMAIL, ADMIN_PASSWORD, and ADMIN_SECRET in your .env file to
          control who can sign in.
        </p>
      </div>
    </div>
  );
}
