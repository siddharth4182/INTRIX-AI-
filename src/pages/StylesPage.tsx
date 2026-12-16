import { STYLES } from '@/data/catalog';

export function StylesPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-16 md:px-10">
      <p className="section-eyebrow">Find your look</p>
      <h1 className="mt-4 font-display text-5xl font-bold text-white">Explore design styles.</h1>
      <p className="mb-8 max-w-2xl text-gray-400">
        Use these starting points to shape a room that feels personal.
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {STYLES.map((style) => (
          <article className="glass-card glass-card-hover overflow-hidden" key={style.id}>
            <img className="aspect-video w-full object-cover" src={style.image} alt="" />
            <div className="p-6">
              <p className="section-eyebrow">{style.tagline}</p>
              <h2 className="mt-3 font-display text-xl font-semibold text-white">{style.name}</h2>
              <p className="mt-2 text-gray-400">{style.description}</p>
              <div className="mt-4 flex gap-2" aria-label={`${style.name} color palette`}>
                {style.palette.map((color) => (
                  <span
                    key={color}
                    className="h-5 w-5 rounded-full border border-white/20"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
