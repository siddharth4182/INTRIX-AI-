import { useState, type ReactNode } from 'react';
import {
  AlertCircle,
  Download,
  LoaderCircle,
  WandSparkles,
} from 'lucide-react';
import { CompareSlider } from '@/components/CompareSlider';
import { ImageUploader } from '@/components/ImageUploader';
import {
  BUDGET_LEVELS,
  COLOR_PREFS,
  LUXURY_LEVELS,
  ORIGIN_PREFS,
  ROOM_TYPES,
} from '@/data/catalog';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';

const DESIGN_STYLES = [
  { id: 'modern-luxury', label: 'Modern Luxury' },
  { id: 'minimalist', label: 'Minimalist' },
  { id: 'scandinavian', label: 'Scandinavian' },
  { id: 'contemporary', label: 'Contemporary' },
  { id: 'industrial', label: 'Industrial' },
  { id: 'japandi', label: 'Japandi' },
  { id: 'royal-classic', label: 'Royal Classic' },
  { id: 'futuristic', label: 'Futuristic' },
  { id: 'modern-indian', label: 'Modern Indian' },
  { id: 'bohemian', label: 'Bohemian' },
  { id: 'art-deco', label: 'Art Deco' },
  { id: 'mediterranean', label: 'Mediterranean' },
  { id: 'luxury-hotel', label: 'Luxury Hotel Style' },
  { id: 'warm-minimalist', label: 'Warm Minimalist' },
  { id: 'smart-home', label: 'Smart Home Futuristic' },
] as const;

type DesignVariant = {
  id: string;
  label: string;
  status: 'pending' | 'generating' | 'complete' | 'failed';
  imageUrl?: string;
  error?: string;
};

type RedesignResponse = { imageUrl: string };

function createVariants(): DesignVariant[] {
  return DESIGN_STYLES.map(({ id, label }) => ({ id, label, status: 'pending' }));
}

export function DesignerPage() {
  const [image, setImage] = useState<string | null>(null);
  const [roomType, setRoomType] = useState('Living Room');
  const [budget, setBudget] = useState('Comfort');
  const [color, setColor] = useState('Warm Neutrals');
  const [luxury, setLuxury] = useState('Polished');
  const [origin, setOrigin] = useState('A Blend of Both');
  const [variants, setVariants] = useState<DesignVariant[]>(createVariants);
  const [selectedId, setSelectedId] = useState<string>(DESIGN_STYLES[0].id);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationError, setGenerationError] = useState<string | null>(null);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  const selected = variants.find((variant) => variant.id === selectedId);
  const completedCount = variants.filter((variant) => variant.status === 'complete').length;

  function resetResults(nextImage: string | null) {
    setImage(nextImage);
    setVariants(createVariants());
    setSelectedId(DESIGN_STYLES[0].id);
    setGenerationError(null);
    setDownloadError(null);
  }

  async function generateDesigns() {
    if (!image || isGenerating) return;
    if (!isSupabaseConfigured || !supabase) {
      setGenerationError(
        'Image generation is not configured. Set the Supabase URL and anon key, deploy the interior-redesign function, and configure its Replicate secret.',
      );
      return;
    }
    const client = supabase;

    setIsGenerating(true);
    setGenerationError(null);
    setDownloadError(null);
    setVariants(createVariants());

    let nextIndex = 0;
    let stopped = false;
    const worker = async () => {
      while (!stopped) {
        const index = nextIndex++;
        const variant = DESIGN_STYLES[index];
        if (!variant) return;

        setVariants((current) =>
          current.map((item) =>
            item.id === variant.id ? { ...item, status: 'generating' } : item,
          ),
        );

        try {
          const { data, error } = await client.functions.invoke<RedesignResponse>(
            'interior-redesign',
            {
              body: {
                image,
                style: variant.label,
                roomType,
                budget,
                color,
                luxury,
                origin,
              },
            },
          );
          if (error) {
            let message = error.message;
            if (error.context instanceof Response) {
              const details = await error.context.clone().json().catch(() => null);
              if (details && typeof details.error === 'string') message = details.error;
            }
            throw new Error(message);
          }
          if (!data?.imageUrl) throw new Error('The image service returned no redesigned image.');

          setVariants((current) =>
            current.map((item) =>
              item.id === variant.id
                ? { ...item, status: 'complete', imageUrl: data.imageUrl }
                : item,
            ),
          );
        } catch (cause) {
          const message = cause instanceof Error ? cause.message : 'Image generation failed.';
          stopped = true;
          setGenerationError(`${variant.label}: ${message}`);
          setVariants((current) =>
            current.map((item) =>
              item.id === variant.id ? { ...item, status: 'failed', error: message } : item,
            ),
          );
        }
      }
    };

    try {
      await Promise.all([worker(), worker(), worker()]);
      if (stopped) {
        setVariants((current) =>
          current.map((item) =>
            item.status === 'pending'
              ? { ...item, status: 'failed', error: 'Not started because another request failed.' }
              : item,
          ),
        );
      }
    } finally {
      setIsGenerating(false);
    }
  }

  async function downloadSelected() {
    if (!selected?.imageUrl) return;
    setDownloadError(null);
    try {
      const response = await fetch(selected.imageUrl);
      if (!response.ok) throw new Error(`Download failed (${response.status}).`);
      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = objectUrl;
      link.download = `intrix-ai-${selected.id}.png`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    } catch (cause) {
      setDownloadError(
        cause instanceof Error
          ? `${cause.message} You can open the image in a new tab instead.`
          : 'Could not download the image. You can open it in a new tab instead.',
      );
    }
  }

  return (
    <div className="px-5 pb-24 pt-12 md:px-8">
      <div className="mx-auto max-w-[1500px]">
        <header className="mb-10 text-center">
          <p className="section-eyebrow">AI Designer</p>
          <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-white md:text-[48px]">
            Upload a room. <span className="text-gradient-gold">Receive fifteen rooms back.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-3xl text-sm leading-6 text-gray-400">
            Each concept uses your photo as its image reference. AI can still alter room details;
            review windows, doors, and perspective before using a design.
          </p>
        </header>

        <div className="grid items-start gap-6 lg:grid-cols-2">
          <section className="rounded-[18px] border border-white/10 bg-[#10131c] p-8 shadow-2xl">
            <h2 className="font-display text-2xl font-bold text-white">Step 1 — Upload your room</h2>
            <div className={`mt-8 ${isGenerating ? 'pointer-events-none opacity-60' : ''}`}>
              <ImageUploader image={image} onImage={resetResults} />
            </div>
          </section>

          <section className="rounded-[18px] border border-white/10 bg-[#10131c] p-8 shadow-2xl">
            <h2 className="font-display text-2xl font-bold text-white">Step 2 — Select your preferences</h2>

            <fieldset disabled={isGenerating} className="disabled:opacity-60">
              <div className="mt-8">
                <PreferenceHeading>Room type</PreferenceHeading>
                <ChoiceGrid>
                  {ROOM_TYPES.map((option) => (
                    <Choice key={option} selected={roomType === option} onClick={() => setRoomType(option)}>
                      {option}
                    </Choice>
                  ))}
                </ChoiceGrid>
              </div>

              <div className="mt-8">
                <PreferenceHeading>Budget</PreferenceHeading>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {BUDGET_LEVELS.map((option) => (
                    <Choice
                      key={option.id}
                      selected={budget === option.label}
                      onClick={() => setBudget(option.label)}
                      className="h-[78px] !px-3 !text-center"
                    >
                      <span className="block">{option.label}</span>
                      <span className="mt-1 block text-xs font-normal text-gray-400">{option.hint}</span>
                    </Choice>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <PreferenceHeading>Color preferences</PreferenceHeading>
                <ChoiceGrid>
                  {COLOR_PREFS.map((option) => (
                    <Choice key={option.id} selected={color === option.label} onClick={() => setColor(option.label)}>
                      <span
                        className="h-4 w-4 rounded-full"
                        style={{ backgroundColor: option.swatch }}
                        aria-hidden="true"
                      />
                      {option.label}
                    </Choice>
                  ))}
                </ChoiceGrid>
              </div>

              <div className="mt-8">
                <PreferenceHeading>Luxury level</PreferenceHeading>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {LUXURY_LEVELS.map((option) => (
                    <Choice
                      key={option}
                      selected={luxury === option}
                      onClick={() => setLuxury(option)}
                      className="h-[52px]"
                    >
                      {option}
                    </Choice>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <PreferenceHeading>Style origin</PreferenceHeading>
                <ChoiceGrid>
                  {ORIGIN_PREFS.map((option) => (
                    <Choice key={option.id} selected={origin === option.label} onClick={() => setOrigin(option.label)}>
                      {option.label}
                    </Choice>
                  ))}
                </ChoiceGrid>
              </div>
            </fieldset>

            <button
              type="button"
              onClick={generateDesigns}
              disabled={!image || isGenerating}
              className={`mt-8 flex h-[64px] w-full items-center justify-center gap-3 rounded-full font-semibold transition-all ${
                image && !isGenerating
                  ? 'bg-gradient-to-r from-gold-600 via-gold-500 to-gold-400 text-charcoal-950 hover:brightness-110'
                  : 'cursor-not-allowed bg-gold-700/70 text-charcoal-950/75'
              }`}
            >
              {isGenerating ? <LoaderCircle className="animate-spin" size={20} /> : <WandSparkles size={20} />}
              {isGenerating
                ? `Generating designs (${completedCount}/15)`
                : image
                  ? 'Generate my fifteen designs'
                  : 'Upload a room photo to begin'}
            </button>
            <p className="mt-3 text-center text-xs leading-5 text-gray-500">
              Your room photo and preferences are sent to the configured Supabase and Replicate services
              to generate each concept.
            </p>
          </section>
        </div>

        {generationError && (
          <p role="alert" className="mt-6 flex items-start gap-2 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-200">
            <AlertCircle className="mt-0.5 shrink-0" size={18} />
            {generationError}
          </p>
        )}

        {image && (isGenerating || completedCount > 0 || generationError) && (
          <section className="mt-10">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="section-eyebrow">Your design concepts</p>
                <h2 className="mt-2 font-display text-2xl font-bold text-white">
                  {completedCount} of 15 designs ready
                </h2>
              </div>
              <p className="text-sm text-gray-400">{roomType} · {budget} · {color}</p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
              {variants.map((variant) => (
                <button
                  type="button"
                  key={variant.id}
                  onClick={() => setSelectedId(variant.id)}
                  disabled={!variant.imageUrl}
                  aria-pressed={selectedId === variant.id}
                  className={`overflow-hidden rounded-xl border text-left transition-colors ${
                    selectedId === variant.id ? 'border-gold-500' : 'border-white/10'
                  } ${variant.imageUrl ? 'hover:border-gold-500/60' : 'cursor-default'}`}
                >
                  {variant.imageUrl ? (
                    <img src={variant.imageUrl} alt={`${variant.label} redesign`} className="aspect-[4/3] w-full object-cover" />
                  ) : (
                    <div className="flex aspect-[4/3] items-center justify-center bg-white/[0.04] text-gray-400">
                      {variant.status === 'generating' ? (
                        <LoaderCircle className="animate-spin text-gold-400" size={24} />
                      ) : variant.status === 'failed' ? (
                        <AlertCircle className="text-red-300" size={22} />
                      ) : (
                        <span className="text-xs">Waiting</span>
                      )}
                    </div>
                  )}
                  <span className="block px-3 py-2 text-sm font-medium text-white">{variant.label}</span>
                  {variant.error && <span className="block px-3 pb-2 text-xs text-red-300">{variant.error}</span>}
                </button>
              ))}
            </div>

            {selected?.imageUrl && image && (
              <div className="mt-8 rounded-[18px] border border-white/10 bg-[#10131c] p-6">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="section-eyebrow">Before and after</p>
                    <h3 className="mt-2 font-display text-2xl font-bold text-white">{selected.label}</h3>
                  </div>
                  <button type="button" onClick={downloadSelected} className="btn-ghost !px-4 !py-2.5 text-sm">
                    <Download size={17} />
                    Download design
                  </button>
                </div>
                {downloadError && (
                  <p role="alert" className="mb-4 text-sm text-red-300">
                    {downloadError}{' '}
                    <a href={selected.imageUrl} target="_blank" rel="noreferrer" className="underline">
                      Open image
                    </a>
                  </p>
                )}
                <CompareSlider before={image} after={selected.imageUrl} />
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  <figure>
                    <figcaption className="mb-2 text-sm text-gray-400">Original room</figcaption>
                    <img src={image} alt="Original uploaded room" className="aspect-[4/3] w-full rounded-xl object-cover" />
                  </figure>
                  <figure>
                    <figcaption className="mb-2 text-sm text-gray-400">{selected.label} concept</figcaption>
                    <img src={selected.imageUrl} alt={`${selected.label} room redesign`} className="aspect-[4/3] w-full rounded-xl object-cover" />
                  </figure>
                </div>
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
}

function PreferenceHeading({ children }: { children: ReactNode }) {
  return <p className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-gray-500">{children}</p>;
}

function ChoiceGrid({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap gap-3">{children}</div>;
}

function Choice({
  selected,
  onClick,
  children,
  className = '',
}: {
  selected: boolean;
  onClick: () => void;
  children: ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex h-[44px] items-center justify-center gap-2 rounded-full border px-5 text-sm font-medium transition-colors ${
        selected
          ? 'border-gold-500/80 bg-gold-500/10 text-gold-300'
          : 'border-white/10 bg-charcoal-800/60 text-gray-300 hover:border-white/20 hover:text-white'
      } ${className}`}
      aria-pressed={selected}
    >
      {children}
    </button>
  );
}
