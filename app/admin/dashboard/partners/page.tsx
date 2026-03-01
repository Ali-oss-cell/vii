export default function AdminPartnersPage() {
  return (
    <div>
      <h2 className="text-2xl font-semibold text-white mb-2">Partners</h2>
      <p className="text-white/50 text-sm mb-6">
        Manage the partner logos shown in the marquee on the homepage. Add,
        edit, reorder, or remove partners (name and optional logo image).
      </p>
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 max-w-lg">
        <p className="text-sm text-white/60">
          Connect your backend to list and edit partners. The current site uses
          text labels (e.g. EMAAR, DAMAC). You can keep text or switch to logo
          images when your backend supports uploads.
        </p>
      </div>
    </div>
  );
}
