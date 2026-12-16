import type { ReactNode } from 'react';
import { STYLES } from '@/data/catalog';
import { navigate } from '@/lib/router';
import {
  ArrowRight,
  Bookmark,
  Box,
  Camera,
  IndianRupee,
  Layers3,
  MessagesSquare,
  ScanLine,
  WandSparkles,
} from 'lucide-react';

export function HomePage() {
  return (
    <>
      <section className="overflow-hidden">
        <div className="mx-auto grid min-h-[690px] max-w-[1600px] items-center gap-12 px-5 py-16 md:px-10 lg:grid-cols-[1.02fr_.98fr]">
          <div className="animate-fadeUp">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-gold-500/25 bg-gold-500/10 px-4 py-2 text-sm font-medium text-gold-400">
              <WandSparkles size={16} />
              AI-powered interior transformation
            </div>
            <h1 className="max-w-[690px] font-display text-5xl font-bold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-[76px]">
              Your Space.
              <span className="mt-1 block text-gradient-gold">Reimagined by AI.</span>
            </h1>
            <p className="mt-8 max-w-[620px] text-lg leading-8 text-gray-400 md:text-xl">
              One photograph. Fifteen possibilities. Infinite ways to live.
              <br />
              Upload your room and watch it become a photorealistic interior concept in seconds.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <button type="button" onClick={() => navigate('designer')} className="btn-gold !px-7 !py-4">
                <WandSparkles size={19} />
                Transform Your Room
              </button>
              <button type="button" onClick={() => navigate('styles')} className="btn-ghost !px-7 !py-4">
                Explore 15 Styles
                <ArrowRight size={19} />
              </button>
            </div>
            <div className="mt-14 grid max-w-[580px] grid-cols-3">
              <Stat value="15" label="Signature styles" />
              <Stat value="4K" label="Photorealistic output" />
              <Stat value="30s" label="Average generation" />
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[690px]">
            <div className="absolute -inset-8 -z-10 rounded-full bg-gold-500/5 blur-3xl" />
            <img
              className="h-[520px] w-full rounded-2xl object-cover shadow-2xl"
              src={STYLES[1].image}
              alt="A refined modern room interior"
            />
          </div>
        </div>
      </section>

      <section className="border-t border-white/5 bg-[#10131c]/35 px-5 py-24">
        <div className="mx-auto max-w-[1500px]">
          <div className="text-center">
            <p className="section-eyebrow">How it works</p>
            <h2 className="mt-4 font-display text-3xl font-bold text-white md:text-[46px]">
              From photo to <span className="text-gradient-gold">dream home</span> in three steps
            </h2>
            <p className="mx-auto mt-5 max-w-[760px] text-lg leading-8 text-gray-400">
              No design experience needed. The AI preserves your room&apos;s structure while transforming everything else.
            </p>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            <Step
              icon={<Camera size={24} />}
              title="Upload your room"
              text="Bedroom, living room, kitchen, bathroom — any photo of the space you want to transform."
            />
            <Step
              icon={<Layers3 size={24} />}
              title="Select your preferences"
              text="Room type, budget, colour palette, luxury level, and whether you lean Indian or international."
              featured
            />
            <Step
              icon={<WandSparkles size={24} />}
              title="Generate 15 designs"
              text="Photorealistic concepts in every signature style, each with a live budget estimate attached."
            />
          </div>
        </div>
      </section>

      <section className="overflow-hidden px-5 py-24">
        <div className="mx-auto max-w-[1500px]">
          <div className="text-center">
            <p className="section-eyebrow">The collection</p>
            <h2 className="mt-4 font-display text-3xl font-bold text-white md:text-[46px]">
              Fifteen styles. <span className="text-gradient-gold">One vision.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-[820px] text-lg leading-8 text-gray-400">
              Trending, luxury, traditional and futuristic — a mixture curated for every taste and every budget.
            </p>
          </div>
          <div className="mt-14 flex gap-5 overflow-x-auto pb-4">
            {STYLES.map((style) => (
              <button
                type="button"
                key={style.id}
                onClick={() => navigate('styles')}
                className="group relative h-[330px] min-w-[260px] overflow-hidden rounded-2xl border border-white/10 text-left"
              >
                <img
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  src={style.image}
                  alt={style.name}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/10 to-transparent" />
                <div className="absolute bottom-0 left-0 p-5">
                  <h3 className="font-display text-xl font-bold text-white">{style.name}</h3>
                  <p className="mt-1 text-sm text-gold-400">{style.tagline}</p>
                </div>
              </button>
            ))}
          </div>
          <div className="mt-8 text-center">
            <button type="button" onClick={() => navigate('styles')} className="btn-ghost">
              Browse all 15 styles
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      <section className="px-5 py-24">
        <div className="mx-auto max-w-[1500px]">
          <div className="text-center">
            <p className="section-eyebrow">Beyond generation</p>
            <h2 className="mt-4 font-display text-3xl font-bold text-white md:text-[46px]">
              A platform, <span className="text-gradient-gold">not a filter</span>
            </h2>
            <p className="mt-5 text-lg text-gray-400">
              Every feature you need to go from inspiration to a finished, furnished room.
            </p>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Feature icon={<Box />} title="Before vs After" text="Drag a slider to compare your original room with every AI concept." />
            <Feature icon={<WandSparkles />} title="AI Room Customizer" text={'"Make it dark green." "Add a chandelier." Refine any design with words.'} />
            <Feature icon={<IndianRupee />} title="AI Budget Estimator" text="Item-wise costs in Indian market terms — location and material aware." />
            <Feature icon={<MessagesSquare />} title="AI Design Assistant" text={'Chat your brief: "12×14 bedroom, ₹2 lakh budget, luxury look." Get a full plan.'} />
            <Feature icon={<ScanLine />} title="Room Scanner" text="Multiple angles become dimension estimates, window maps and lighting analysis." />
            <Feature icon={<Bookmark />} title="Save Your Dream Home" text="Projects, favourites, downloads and shareable links for friends and family." />
          </div>
        </div>
      </section>

      <section className="px-5 py-28">
        <div className="mx-auto max-w-[900px] text-center">
          <h2 className="font-display text-4xl font-bold leading-tight text-white md:text-[58px]">
            Ready to meet the <span className="text-gradient-gold">other<br />fifteen</span> versions of your room?
          </h2>
          <p className="mx-auto mt-7 max-w-[720px] text-lg leading-8 text-gray-400">
            Free to start. No design skills required. Your photo never leaves your project folder.
          </p>
          <button type="button" onClick={() => navigate('designer')} className="btn-gold mt-9 !px-8 !py-4">
            <WandSparkles size={20} />
            Start Designing — It&apos;s Free
          </button>
        </div>
      </section>
    </>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="font-display text-3xl font-bold text-gold-400">{value}</p>
      <p className="mt-1 text-[11px] uppercase tracking-wider text-gray-500">{label}</p>
    </div>
  );
}

function Step({
  icon,
  title,
  text,
  featured = false,
}: {
  icon: ReactNode;
  title: string;
  text: string;
  featured?: boolean;
}) {
  return (
    <article className={`min-h-[260px] rounded-2xl border p-10 ${featured ? 'border-gold-500/40 bg-gold-500/[0.04]' : 'border-white/10 bg-white/[0.025]'}`}>
      <span className="flex h-14 w-14 items-center justify-center rounded-xl border border-gold-500/20 bg-gold-500/10 text-gold-400">
        {icon}
      </span>
      <h3 className="mt-8 font-display text-[22px] font-bold text-white">{title}</h3>
      <p className="mt-4 text-base leading-7 text-gray-400">{text}</p>
    </article>
  );
}

function Feature({ icon, title, text }: { icon: ReactNode; title: string; text: string }) {
  return (
    <article className="glass-card min-h-[200px] p-8">
      <span className="text-gold-400 [&>svg]:h-7 [&>svg]:w-7">{icon}</span>
      <h3 className="mt-6 font-display text-xl font-bold text-white">{title}</h3>
      <p className="mt-4 leading-7 text-gray-400">{text}</p>
    </article>
  );
}
