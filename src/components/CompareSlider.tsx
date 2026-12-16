import { useEffect, useRef, useState } from 'react';
import { GripVertical } from 'lucide-react';

export function CompareSlider({
  before,
  after,
  beforeLabel = 'Original',
  afterLabel = 'AI Design',
}: {
  before: string;
  after: string;
  beforeLabel?: string;
  afterLabel?: string;
}) {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  useEffect(() => {
    function move(clientX: number) {
      const rect = ref.current?.getBoundingClientRect();
      if (!rect) return;
      const pct = ((clientX - rect.left) / rect.width) * 100;
      setPos(Math.min(100, Math.max(0, pct)));
    }

    function onMove(event: MouseEvent) {
      if (dragging.current) move(event.clientX);
    }

    function onTouch(event: TouchEvent) {
      if (dragging.current && event.touches[0]) move(event.touches[0].clientX);
    }

    function stop() {
      dragging.current = false;
    }

    window.addEventListener('mousemove', onMove);
    window.addEventListener('touchmove', onTouch);
    window.addEventListener('mouseup', stop);
    window.addEventListener('touchend', stop);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchmove', onTouch);
      window.removeEventListener('mouseup', stop);
      window.removeEventListener('touchend', stop);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="relative aspect-[4/3] w-full cursor-ew-resize select-none overflow-hidden rounded-2xl border border-white/10"
      onMouseDown={(event) => {
        dragging.current = true;
        const rect = ref.current?.getBoundingClientRect();
        if (rect) {
          const pct = ((event.clientX - rect.left) / rect.width) * 100;
          setPos(Math.min(100, Math.max(0, pct)));
        }
      }}
      onTouchStart={() => {
        dragging.current = true;
      }}
    >
      <img
        src={after}
        alt={afterLabel}
        className="absolute inset-0 h-full w-full object-cover"
        draggable={false}
      />
      <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
        <img
          src={before}
          alt={beforeLabel}
          className="absolute inset-0 h-full w-full object-cover"
          style={{
            width: ref.current ? `${ref.current.offsetWidth}px` : '100%',
            maxWidth: 'none',
          }}
          draggable={false}
        />
      </div>

      <div className="absolute inset-y-0 w-0.5 bg-white/90" style={{ left: `${pos}%` }}>
        <span className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full bg-white text-charcoal-950 shadow-lg">
          <GripVertical size={18} />
        </span>
      </div>

      <span className="absolute left-3 top-3 rounded-full bg-charcoal-950/70 px-3 py-1 text-xs text-gray-200 backdrop-blur">
        {beforeLabel}
      </span>
      <span className="absolute right-3 top-3 rounded-full bg-gold-500/80 px-3 py-1 text-xs font-medium text-charcoal-950 backdrop-blur">
        {afterLabel}
      </span>
    </div>
  );
}
