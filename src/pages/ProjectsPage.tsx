export function ProjectsPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-16 md:px-10">
      <p className="section-eyebrow">Your workspace</p>
      <h1 className="mt-4 font-display text-5xl font-bold text-white">Projects</h1>
      <p className="mb-8 max-w-2xl text-gray-400">
        Your saved projects will appear here. Connect Supabase to add cloud
        storage and project saving.
      </p>
      <article className="glass-card max-w-xl p-6">
        <h2 className="font-display text-xl font-semibold text-white">No projects yet</h2>
        <p className="mt-2 text-gray-400">
          Start with the Designer page and return here when you are ready to save.
        </p>
      </article>
    </div>
  );
}
