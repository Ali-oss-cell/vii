export default function AdminAboutPage() {
  return (
    <div>
      <h2 className="text-2xl font-semibold text-white mb-2">About Page</h2>
      <p className="text-white/50 text-sm mb-6">
        Edit the content of the About Us page: hero (title, subtitle, image),
        story section, mission statement, values, and stats.
      </p>
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 max-w-lg">
        <p className="text-sm text-white/60">
          Connect your backend or CMS to edit hero, story, mission, values, and
          key stats. Changes will appear on <code className="text-[#3B82F6]">/about</code>.
        </p>
      </div>
    </div>
  );
}
