import { useEffect, useState } from 'react';
import { Image as ImageIcon, Upload, X } from 'lucide-react';
import { SAMPLE_ROOMS } from '@/data/catalog';

export function ImageUploader({
  image,
  onImage,
}: {
  image: string | null;
  onImage: (dataUrl: string | null) => void;
}) {
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!error) return;
    const timer = setTimeout(() => setError(null), 4000);
    return () => clearTimeout(timer);
  }, [error]);

  async function handleFile(file: File) {
    if (!file.type.startsWith('image/')) {
      setError('Please choose an image file (JPG, PNG, WebP).');
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setError('That image is larger than 8 MB. Please pick a smaller photo.');
      return;
    }

    try {
      const bitmap = await createImageBitmap(file);
      const scale = Math.min(1, 1536 / Math.max(bitmap.width, bitmap.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(bitmap.width * scale);
      canvas.height = Math.round(bitmap.height * scale);
      const context = canvas.getContext('2d');
      if (!context) throw new Error('Your browser could not process this photo.');

      context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      bitmap.close();
      onImage(canvas.toDataURL('image/jpeg', 0.86));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not read that file. Please try another photo.');
    }
  }

  return (
    <div>
      {image ? (
        <div className="group relative overflow-hidden rounded-2xl border border-white/10">
          <img src={image} alt="Your room" className="aspect-[4/3] w-full object-cover" />
          <button
            type="button"
            onClick={() => onImage(null)}
            className="absolute right-3 top-3 rounded-full bg-charcoal-950/80 p-2 text-gray-300 backdrop-blur transition-colors hover:text-white"
            aria-label="Remove photo"
          >
            <X size={16} />
          </button>
          <div className="absolute bottom-3 left-3 rounded-full bg-charcoal-950/80 px-3 py-1 text-xs text-emerald-400 backdrop-blur">
            Room uploaded
          </div>
        </div>
      ) : (
        <label
          onDragOver={(event) => {
            event.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(event) => {
            event.preventDefault();
            setDragOver(false);
            const file = event.dataTransfer.files?.[0];
            if (file) handleFile(file);
          }}
          className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-14 text-center transition-all duration-300 ${
            dragOver
              ? 'border-gold-500 bg-gold-500/10'
              : 'border-white/15 bg-charcoal-800/40 hover:border-gold-500/50 hover:bg-charcoal-800/70'
          }`}
        >
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) handleFile(file);
              event.currentTarget.value = '';
            }}
          />
          <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-500/15 text-gold-400">
            <Upload size={24} />
          </span>
          <p className="font-display font-semibold text-white">Upload your room photo</p>
          <p className="mt-1 text-sm text-gray-500">
            Bedroom, living room, kitchen, bathroom, etc.
          </p>
          <p className="mt-3 text-xs text-gray-600">
            Drag & drop, or click to browse · JPG, PNG, WebP up to 8 MB
          </p>
        </label>
      )}

      {error && (
        <p className="mt-3 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-sm text-red-300">
          {error}
        </p>
      )}

      <div className="mt-5">
        <p className="mb-3 flex items-center gap-2 text-xs uppercase tracking-wider text-gray-500">
          <ImageIcon size={13} /> Or try with a sample room
        </p>
        <div className="grid grid-cols-3 gap-3">
          {SAMPLE_ROOMS.map((sample) => (
            <button
              type="button"
              key={sample.label}
              onClick={() => onImage(sample.image)}
              className="group relative overflow-hidden rounded-xl border border-white/10 transition-all duration-300 hover:border-gold-500/50"
            >
              <img
                src={sample.image}
                alt={sample.label}
                className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 bg-charcoal-950/70 px-2 py-1 text-[10px] text-gray-300 backdrop-blur">
                {sample.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
