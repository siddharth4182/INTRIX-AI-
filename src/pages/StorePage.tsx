import { PRODUCTS } from '@/data/catalog';
import { formatINR } from '@/lib/utils';

export function StorePage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-16 md:px-10">
      <p className="section-eyebrow">Curated picks</p>
      <h1 className="mt-4 font-display text-5xl font-bold text-white">Pieces for your space.</h1>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PRODUCTS.map((product) => (
          <article className="glass-card glass-card-hover overflow-hidden" key={product.name}>
            <img className="aspect-video w-full object-cover" src={product.image} alt={product.name} />
            <div className="p-6">
              <p className="section-eyebrow">{product.category}</p>
              <h2 className="mt-3 text-xl font-semibold text-white">{product.name}</h2>
              <p className="mt-4 font-medium text-gold-400">{formatINR(product.price)}</p>
              <p className="mt-2 text-sm text-gray-400">Styles: {product.styles.join(', ')}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
