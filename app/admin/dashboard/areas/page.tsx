export default function AdminAreasPage() {
  return (
    <div>
      <h2 className="text-2xl font-semibold text-white mb-2">Popular Areas</h2>
      <p className="text-white/50 text-sm mb-6">
        Manage the areas shown in the “Popular Areas” carousel and their detail
        pages. Add, edit, or reorder areas (name, slug, tagline, image, hero
        image, description, highlights, map coordinates).
      </p>
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 max-w-lg">
        <p className="text-sm text-white/60">
          Connect your backend to list, add, and edit areas. Each area powers a
          card on the homepage and the page at <code className="text-[#3B82F6]">/area/[slug]</code>.
        </p>
      </div>
    </div>
  );
}
