# Home Design App Starter

Create the folders and files shown below, then copy each matching code block into its file.

## Folder structure

```text
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
├── .env                         # Optional: Supabase project saving
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    ├── vite-env.d.ts
    ├── components/
    │   ├── Layout.tsx
    │   ├── CompareSlider.tsx
    │   └── ImageUploader.tsx
    ├── data/
    │   └── catalog.ts
    ├── lib/
    │   ├── router.ts
    │   ├── supabase.ts
    │   └── utils.ts
    └── pages/
        ├── HomePage.tsx
        ├── DesignerPage.tsx
        ├── StylesPage.tsx
        ├── BudgetPage.tsx
        ├── StorePage.tsx
        ├── AssistantPage.tsx
        ├── ProjectsPage.tsx
        └── AboutPage.tsx
```

## `package.json`

```json
{
  "name": "interior-ai-studio",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "typecheck": "tsc --noEmit -p tsconfig.app.json"
  },
  "dependencies": {
    "@supabase/supabase-js": "^2.57.4",
    "lucide-react": "^0.446.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  },
  "devDependencies": {
    "@eslint/js": "^9.9.1",
    "@types/react": "^18.3.5",
    "@types/react-dom": "^18.3.0",
    "@vitejs/plugin-react": "^5.1.1",
    "autoprefixer": "^10.4.18",
    "eslint": "^9.9.1",
    "postcss": "^8.4.35",
    "tailwindcss": "^3.4.1",
    "typescript": "^5.5.3",
    "typescript-eslint": "^8.3.0",
    "vite": "^7.3.7"
  }
}
```

## `index.html`

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Interior AI Studio — Your Space. Reimagined by AI.</title>
    <meta name="description" content="Upload your room photo and explore interior design ideas, styles, and budget estimates." />
    <meta property="og:image" content="https://bolt.new/static/og_default.png" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:image" content="https://bolt.new/static/og_default.png" />
  </head>
  <body style="background-color: #0B0C10">
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

## `postcss.config.js`

```js
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

## `tailwind.config.js`

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: {
          950: '#0B0C10',
          900: '#111318',
          800: '#191C24',
          700: '#232733',
          600: '#2F3444',
        },
        gold: {
          300: '#F0DFA8',
          400: '#E6C87A',
          500: '#D4AF37',
          600: '#B8942E',
        },
        violet: {
          400: '#A78BFA',
          500: '#8B5CF6',
        },
      },
      fontFamily: {
        display: ['Sora', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.7s ease-out both',
        floatSlow: 'floatSlow 6s ease-in-out infinite',
        shimmer: 'shimmer 2.5s linear infinite',
        pulseGlow: 'pulseGlow 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
```

## `tsconfig.json`

```json
{
  "files": [],
  "references": [
    { "path": "./tsconfig.app.json" },
    { "path": "./tsconfig.node.json" }
  ]
}
```

## `tsconfig.app.json`

```json
{
  "compilerOptions": {
    "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.app.tsbuildinfo",
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    },
    "verbatimModuleSyntax": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": false,
    "noUnusedParameters": false,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"]
}
```

## `tsconfig.node.json`

```json
{
  "compilerOptions": {
    "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.node.tsbuildinfo",
    "target": "ES2022",
    "lib": ["ES2023"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "verbatimModuleSyntax": true,
    "noEmit": true,
    "strict": true
  },
  "include": ["vite.config.ts"]
}
```

## `vite.config.ts`

```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  optimizeDeps: {
    exclude: ["lucide-react"],
  },
});
```

## `src/vite-env.d.ts`

```ts
/// <reference types="vite/client" />
```

## `src/main.tsx`

```tsx
/// <reference types="vite/client" />
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

## `src/App.tsx`

```tsx
import { useHashRoute } from '@/lib/router';
import { Navbar, Footer } from '@/components/Layout';
import { HomePage } from '@/pages/HomePage';
import { DesignerPage } from '@/pages/DesignerPage';
import { StylesPage } from '@/pages/StylesPage';
import { BudgetPage } from '@/pages/BudgetPage';
import { StorePage } from '@/pages/StorePage';
import { AssistantPage } from '@/pages/AssistantPage';
import { ProjectsPage } from '@/pages/ProjectsPage';
import { AboutPage } from '@/pages/AboutPage';

function App() {
  const route = useHashRoute();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar active={route} />
      <main className="flex-1">
        {route === 'home' && <HomePage />}
        {route === 'designer' && <DesignerPage />}
        {route === 'styles' && <StylesPage />}
        {route === 'budget' && <BudgetPage />}
        {route === 'store' && <StorePage />}
        {route === 'assistant' && <AssistantPage />}
        {route === 'projects' && <ProjectsPage />}
        {route === 'about' && <AboutPage />}
      </main>
      <Footer />
    </div>
  );
}

export default App;
```

## `src/index.css`

```css
@import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=Inter:wght@300;400;500;600&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

html {
  scroll-behavior: smooth;
}

body {
  @apply bg-charcoal-950 text-gray-200 font-body antialiased;
}

::selection {
  @apply bg-gold-500/30 text-white;
}

::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}
::-webkit-scrollbar-track {
  background: #0b0c10;
}
::-webkit-scrollbar-thumb {
  background: #2f3444;
  border-radius: 8px;
}
::-webkit-scrollbar-thumb:hover {
  background: #d4af37;
}

@layer components {
  .glass-card {
    @apply bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl;
  }
  .glass-card-hover {
    transition: all 0.3s ease;
  }
  .glass-card-hover:hover {
    border-color: rgba(212, 175, 55, 0.4);
    background: rgba(255, 255, 255, 0.08);
    transform: translateY(-4px);
  }
  .btn-gold {
    @apply inline-flex items-center justify-center gap-2 bg-gradient-to-r from-gold-600 via-gold-500 to-gold-400 text-charcoal-950 font-semibold rounded-full px-6 py-3 transition-all duration-300 active:scale-95;
  }
  .btn-gold:hover {
    box-shadow: 0 0 32px rgba(212, 175, 55, 0.4);
    filter: brightness(1.1);
  }
  .btn-ghost {
    @apply inline-flex items-center justify-center gap-2 border border-white/15 text-gray-200 font-medium rounded-full px-6 py-3 transition-all duration-300 active:scale-95;
  }
  .btn-ghost:hover {
    border-color: rgba(212, 175, 55, 0.5);
    color: #e6c87a;
  }
  .section-eyebrow {
    @apply text-gold-500 text-xs font-semibold uppercase tracking-[0.25em];
  }
  .input-dark {
    @apply w-full bg-charcoal-800/80 border border-white/10 rounded-xl px-4 py-3 text-gray-200 placeholder-gray-500 outline-none transition-colors duration-200;
  }
  .input-dark:focus {
    border-color: rgba(212, 175, 55, 0.6);
    box-shadow: 0 0 0 1px rgba(212, 175, 55, 0.3);
  }
  .input-dark::placeholder {
    color: #6b7280;
  }
}

.text-gradient-gold {
  background: linear-gradient(to right, #f0dfa8, #d4af37, #f0dfa8);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
```

## `src/components/Layout.tsx`

```tsx
import { useState, type ReactNode } from 'react';
import { Menu, X } from 'lucide-react';
import { navigate, type Route } from '@/lib/router';

export function Navbar({ active }: { active: Route }) {
  const links: { route: Route; label: string }[] = [
    { route: 'home', label: 'Home' },
    { route: 'designer', label: 'AI Designer' },
    { route: 'styles', label: 'Explore Styles' },
    { route: 'budget', label: 'Budget Planner' },
    { route: 'store', label: 'Furniture' },
    { route: 'assistant', label: 'AI Assistant' },
    { route: 'projects', label: 'My Projects' },
    { route: 'about', label: 'About' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-charcoal-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <button
          type="button"
          onClick={() => navigate('home')}
          className="flex items-center gap-2.5 text-left"
          aria-label="Interior AI Studio home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 font-display text-lg font-bold text-charcoal-950">
            IA
          </span>
          <span className="font-display text-sm font-semibold leading-tight sm:text-base">
            INTERIOR <span className="text-gradient-gold">AI</span> STUDIO
          </span>
        </button>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {links.slice(0, 7).map((link) => (
            <button
              type="button"
              key={link.route}
              onClick={() => navigate(link.route)}
              aria-current={active === link.route ? 'page' : undefined}
              className={`rounded-full px-3.5 py-2 text-sm transition-colors duration-200 ${
                active === link.route
                  ? 'bg-white/10 text-gold-400'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => navigate('designer')}
          className="btn-gold hidden !px-5 !py-2.5 text-sm sm:inline-flex"
        >
          Start Designing
        </button>

        <div className="lg:hidden">
          <MobileMenu links={links} active={active} />
        </div>
      </div>
    </header>
  );
}

function MobileMenu({
  links,
  active,
}: {
  links: { route: Route; label: string }[];
  active: Route;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="rounded-lg border border-white/10 p-2 text-gray-300"
        aria-label="Toggle menu"
        aria-expanded={open}
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
      {open && (
        <div className="glass-card absolute right-0 top-12 w-52 p-2 shadow-2xl">
          {links.map((link) => (
            <button
              type="button"
              key={link.route}
              onClick={() => {
                navigate(link.route);
                setOpen(false);
              }}
              className={`block w-full rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                active === link.route
                  ? 'bg-white/10 text-gold-400'
                  : 'text-gray-300 hover:bg-white/5'
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-charcoal-900/50">
      <div className="mx-auto max-w-7xl px-5 py-10">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-gold-400 to-gold-600 font-display text-sm font-bold text-charcoal-950">
              IA
            </span>
            <span className="font-display text-sm font-semibold">
              INTERIOR <span className="text-gradient-gold">AI</span> STUDIO
            </span>
          </div>
          <p className="text-center text-sm text-gray-500">
            One photograph. Fifteen possibilities. Infinite ways to live.
          </p>
          <p className="text-xs text-gray-600">© 2026 Interior AI Studio</p>
        </div>
      </div>
    </footer>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
}: {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  align?: 'center' | 'left';
}) {
  return (
    <div className={`mb-12 ${align === 'center' ? 'text-center' : 'text-left'} animate-fadeUp`}>
      <p className="section-eyebrow mb-3">{eyebrow}</p>
      <h2 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 max-w-2xl leading-relaxed text-gray-400 ${
            align === 'center' ? 'mx-auto' : ''
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
```

## `src/components/CompareSlider.tsx`

```tsx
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
```

## `src/components/ImageUploader.tsx`

```tsx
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

  function handleFile(file: File) {
    if (!file.type.startsWith('image/')) {
      setError('Please choose an image file (JPG, PNG, WebP).');
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setError('That image is larger than 8 MB. Please pick a smaller photo.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onImage(reader.result);
      } else {
        setError('Could not read that file. Please try another photo.');
      }
    };
    reader.onerror = () => setError('Could not read that file. Please try another photo.');
    reader.readAsDataURL(file);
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
```

## `src/data/catalog.ts`

```ts
export interface StyleDef {
  id: string;
  name: string;
  tagline: string;
  description: string;
  palette: string[];
  image: string;
}

export const STYLES: StyleDef[] = [
  {
    id: 'japandi',
    name: 'Japandi',
    tagline: 'Japanese + Scandinavian',
    description:
      'A serene fusion of Japanese wabi-sabi and Scandinavian functionality. Warm woods, paper textures, and uncluttered calm in every corner.',
    palette: ['#D8CFC0', '#A89B85', '#5B5348'],
    image:
      'https://images.pexels.com/photos/8251487/pexels-photo-8251487.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'quiet-luxury',
    name: 'Quiet Luxury',
    tagline: 'Elegant and expensive look',
    description:
      'Understated opulence through tactile fabrics, muted tones, and impeccable tailoring. Luxury that whispers, never shouts.',
    palette: ['#C9BFAE', '#8F8578', '#3E3A34'],
    image:
      'https://images.pexels.com/photos/34688219/pexels-photo-34688219.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'minimalist',
    name: 'Minimalist',
    tagline: 'Clean and simple',
    description:
      'Less, but better. Crisp surfaces, hidden storage, and breathing room that turns your space into a canvas of calm.',
    palette: ['#F2F0EC', '#C7C3BB', '#6E6A63'],
    image:
      'https://images.pexels.com/photos/19866404/pexels-photo-19866404.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'maximalist',
    name: 'Maximalist',
    tagline: 'Bold and creative',
    description:
      'More is more. Layered patterns, jewel tones, and collected treasures that make every wall tell a story.',
    palette: ['#D96C3F', '#7A9E7E', '#3B2E4A'],
    image:
      'https://images.pexels.com/photos/27255286/pexels-photo-27255286.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'industrial',
    name: 'Industrial',
    tagline: 'Raw urban aesthetics',
    description:
      'Exposed brick, blackened steel, and polished concrete. Warehouse soul meets downtown edge in a loft-inspired retreat.',
    palette: ['#B0A99F', '#6B6560', '#2B2926'],
    image:
      'https://images.pexels.com/photos/7031834/pexels-photo-7031834.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'bohemian',
    name: 'Bohemian',
    tagline: 'Artistic and natural',
    description:
      'Rattan, macramé, and sun-washed textiles. A free-spirited blend of plants, patterns, and wanderlust.',
    palette: ['#E4C29F', '#C97B4A', '#7C5C3E'],
    image:
      'https://images.pexels.com/photos/7181914/pexels-photo-7181914.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'art-deco',
    name: 'Art Deco',
    tagline: 'Vintage luxury',
    description:
      'Gatsby-era glamour with brass inlays, velvet seating, and geometric motifs. Roaring twenties confidence, modern comfort.',
    palette: ['#E8D5A3', '#1F4B4B', '#141414'],
    image:
      'https://images.pexels.com/photos/8135492/pexels-photo-8135492.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'contemporary',
    name: 'Contemporary',
    tagline: 'Modern elegance',
    description:
      'Today\'s best of every world. Sleek lines, neutral backdrops, and curated statement pieces that stay timeless.',
    palette: ['#EDEBE6', '#B5ADA2', '#4A463F'],
    image:
      'https://images.pexels.com/photos/7045921/pexels-photo-7045921.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'mediterranean',
    name: 'Mediterranean',
    tagline: 'Warm and earthy',
    description:
      'Sun-baked plaster, terracotta pots, and olive tones. Coastal evenings and slow living, every single day.',
    palette: ['#E9B489', '#C1673B', '#8A5A3B'],
    image:
      'https://images.pexels.com/photos/6010260/pexels-photo-6010260.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'biophilic',
    name: 'Biophilic',
    tagline: 'Nature-inspired',
    description:
      'Living walls, natural light, and organic textures. A home that breathes with you and blurs the line between inside and out.',
    palette: ['#DCE5D0', '#7FA070', '#4C6744'],
    image:
      'https://images.pexels.com/photos/7836571/pexels-photo-7836571.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'futuristic',
    name: 'Futuristic',
    tagline: 'Next-generation interiors',
    description:
      'LED coves, glossy surfaces, and sculptural silhouettes. A glimpse of 2040, installed in your living room today.',
    palette: ['#0FD9D0', '#5B6EF5', '#0E0F1A'],
    image:
      'https://images.pexels.com/photos/8357327/pexels-photo-8357327.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'modern-indian',
    name: 'Modern Indian',
    tagline: 'Indian contemporary',
    description:
      'Handcrafted wood, block-printed textiles, and jewel accents. Heritage craftsmanship reimagined for city living.',
    palette: ['#E3C285', '#B96A3C', '#5E3A2A'],
    image:
      'https://images.pexels.com/photos/5779553/pexels-photo-5779553.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'scandinavian',
    name: 'Scandinavian',
    tagline: 'Bright and comfortable',
    description:
      'Hygge at home. Pale woods, soft throws, and daylight-maximizing whites that make winters feel warm.',
    palette: ['#F5F2EC', '#D3C7B4', '#8B7E6A'],
    image:
      'https://images.pexels.com/photos/19966766/pexels-photo-19966766.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'neo-classical',
    name: 'Neo-classical',
    tagline: 'Timeless sophistication',
    description:
      'Crown mouldings, symmetry, and restrained grandeur. Classical architecture softened for the modern family.',
    palette: ['#EFE9DC', '#B9AE9A', '#6E6353'],
    image:
      'https://images.pexels.com/photos/7535046/pexels-photo-7535046.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'modern-rustic',
    name: 'Modern Rustic',
    tagline: 'Natural textures',
    description:
      'Reclaimed timber, stone accents, and cozy layering. Countryside warmth with a crisp contemporary finish.',
    palette: ['#DCBE96', '#9C7048', '#57422F'],
    image:
      'https://images.pexels.com/photos/30266114/pexels-photo-30266114.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

export const ROOM_TYPES = [
  'Living Room',
  'Bedroom',
  'Kitchen',
  'Bathroom',
  'Dining Room',
  'Home Office',
  'Kids Room',
  'Balcony',
];

export const BUDGET_LEVELS = [
  { id: 'essential', label: 'Essential', hint: 'Under ₹1L' },
  { id: 'comfort', label: 'Comfort', hint: '₹1L – ₹3L' },
  { id: 'premium', label: 'Premium', hint: '₹3L – ₹8L' },
  { id: 'luxury', label: 'Luxury', hint: '₹8L+' },
];

export const COLOR_PREFS = [
  { id: 'warm', label: 'Warm Neutrals', swatch: '#D9B98F' },
  { id: 'cool', label: 'Cool Greys', swatch: '#9BA8B5' },
  { id: 'earthy', label: 'Earthy Tones', swatch: '#A9774B' },
  { id: 'jewel', label: 'Jewel Tones', swatch: '#2E6E63' },
  { id: 'monochrome', label: 'Monochrome', swatch: '#2B2B2B' },
  { id: 'pastel', label: 'Soft Pastels', swatch: '#D8C7D6' },
];

export const ORIGIN_PREFS = [
  { id: 'indian', label: 'Indian Styles' },
  { id: 'international', label: 'International Styles' },
  { id: 'blend', label: 'A Blend of Both' },
];

export const LUXURY_LEVELS = ['Cozy', 'Polished', 'Upscale', 'Palatial'];

export const SAMPLE_ROOMS = [
  {
    label: 'Empty Living Room',
    image:
      'https://images.pexels.com/photos/8146330/pexels-photo-8146330.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    label: 'Sunlit Apartment',
    image:
      'https://images.pexels.com/photos/3284980/pexels-photo-3284980.png?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    label: 'Minimal Bedroom',
    image:
      'https://images.pexels.com/photos/6782479/pexels-photo-6782479.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

export interface BudgetLine {
  component: string;
  amount: number;
}

export const BUDGET_COMPONENTS: BudgetLine[] = [
  { component: 'Furniture & Upholstery', amount: 35000 },
  { component: 'Lighting', amount: 12000 },
  { component: 'Curtains & Soft Furnishings', amount: 8000 },
  { component: 'Flooring', amount: 25000 },
  { component: 'Wall Design & Paint', amount: 15000 },
];

export const CITIES = [
  { id: 'metro', label: 'Metro City (Mumbai / Delhi / Bengaluru)', factor: 1.2 },
  { id: 'tier2', label: 'Tier-2 City (Pune / Jaipur / Kochi)', factor: 1.0 },
  { id: 'town', label: 'Smaller Town', factor: 0.85 },
];

export const MATERIALS = [
  { id: 'standard', label: 'Standard Finish', factor: 1.0 },
  { id: 'premium', label: 'Premium Finish', factor: 1.45 },
  { id: 'signature', label: 'Signature / Designer', factor: 2.1 },
];

export interface ProductDef {
  name: string;
  category: string;
  price: number;
  image: string;
  styles: string[];
}

export const PRODUCTS: ProductDef[] = [
  {
    name: 'Tufted Leather Armchair',
    category: 'Seating',
    price: 42990,
    image:
      'https://images.pexels.com/photos/14110168/pexels-photo-14110168.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    styles: ['Quiet Luxury', 'Neo-classical'],
  },
  {
    name: 'Sculpted Black Accent Chair',
    category: 'Seating',
    price: 18990,
    image:
      'https://images.pexels.com/photos/39680454/pexels-photo-39680454.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    styles: ['Futuristic', 'Minimalist'],
  },
  {
    name: 'Emerald Leather Lounge Pair',
    category: 'Seating',
    price: 56990,
    image:
      'https://images.pexels.com/photos/1647662/pexels-photo-1647662.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    styles: ['Art Deco', 'Maximalist'],
  },
  {
    name: 'Matte Black Pendant Cluster',
    category: 'Lighting',
    price: 8490,
    image:
      'https://images.pexels.com/photos/13108827/pexels-photo-13108827.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    styles: ['Industrial', 'Minimalist'],
  },
  {
    name: 'Crystal Cascade Chandelier',
    category: 'Lighting',
    price: 32990,
    image:
      'https://images.pexels.com/photos/415052/pexels-photo-415052.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    styles: ['Quiet Luxury', 'Art Deco'],
  },
  {
    name: 'Caged Industrial Wall Light',
    category: 'Lighting',
    price: 4990,
    image:
      'https://images.pexels.com/photos/27224402/pexels-photo-27224402.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    styles: ['Industrial', 'Modern Rustic'],
  },
  {
    name: 'Oak & Linen Pendant Light',
    category: 'Lighting',
    price: 6290,
    image:
      'https://images.pexels.com/photos/2123426/pexels-photo-2123426.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    styles: ['Scandinavian', 'Japandi'],
  },
  {
    name: 'Carved Wooden Chandelier',
    category: 'Lighting',
    price: 27990,
    image:
      'https://images.pexels.com/photos/23020540/pexels-photo-23020540.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    styles: ['Modern Indian', 'Neo-classical'],
  },
  {
    name: 'Curved Abstract Ceiling Fixture',
    category: 'Lighting',
    price: 19990,
    image:
      'https://images.pexels.com/photos/26964369/pexels-photo-26964369.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    styles: ['Futuristic', 'Contemporary'],
  },
  {
    name: 'Boho Rattan Lounge Chair',
    category: 'Seating',
    price: 15990,
    image:
      'https://images.pexels.com/photos/10974994/pexels-photo-10974994.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    styles: ['Bohemian', 'Mediterranean'],
  },
  {
    name: 'Textured Boucle Sofa Set',
    category: 'Seating',
    price: 78990,
    image:
      'https://images.pexels.com/photos/6969778/pexels-photo-6969778.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    styles: ['Quiet Luxury', 'Scandinavian'],
  },
  {
    name: 'Sunlit Loft Seating Nook',
    category: 'Set Inspiration',
    price: 94990,
    image:
      'https://images.pexels.com/photos/30183164/pexels-photo-30183164.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    styles: ['Modern Rustic', 'Biophilic'],
  },
];
```

## `src/lib/router.ts`

```tsx
import { useEffect, useState } from 'react';

export type Route =
  | 'home'
  | 'designer'
  | 'styles'
  | 'projects'
  | 'assistant'
  | 'budget'
  | 'store'
  | 'about';

const VALID: Route[] = [
  'home',
  'designer',
  'styles',
  'projects',
  'assistant',
  'budget',
  'store',
  'about',
];

function parse(): Route {
  const hash = window.location.hash.replace(/^#\/?/, '').split('?')[0];
  return VALID.find((route) => route === hash) ?? 'home';
}

export function useHashRoute(): Route {
  const [route, setRoute] = useState<Route>(parse);

  useEffect(() => {
    const onChange = () => {
      setRoute(parse());
      window.scrollTo({ top: 0, behavior: 'instant' });
    };

    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  return route;
}

export function navigate(route: Route) {
  window.location.hash = `#/${route}`;
}
```

## `src/lib/supabase.ts`

```ts
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

export interface SavedDesign {
  id: string;
  title: string;
  room_type: string;
  style_name: string;
  original_image: string;
  generated_image: string;
  budget_total: number;
  created_at: string;
}

function requireSupabase() {
  if (!supabase) throw new Error('Supabase is not configured.');
  return supabase;
}

export async function fetchSavedDesigns(): Promise<SavedDesign[]> {
  const client = requireSupabase();
  const { data, error } = await client
    .from('saved_designs')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function saveDesign(
  design: Omit<SavedDesign, 'id' | 'created_at'>
): Promise<SavedDesign> {
  const client = requireSupabase();
  const { data, error } = await client
    .from('saved_designs')
    .insert(design)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteDesign(id: string): Promise<void> {
  const client = requireSupabase();
  const { error } = await client.from('saved_designs').delete().eq('id', id);
  if (error) throw error;
}
```

## `src/lib/utils.ts`

```ts
import { BUDGET_COMPONENTS } from '@/data/catalog';

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatINRShort(amount: number): string {
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)} Cr`;
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(2)} L`;
  if (amount >= 1000) return `₹${(amount / 1000).toFixed(0)}K`;
  return `₹${amount}`;
}

export function formatCurrency(amount: number, currency = 'INR'): string {
  return new Intl.NumberFormat('en-IN', {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

const STYLE_MULTIPLIERS: Record<string, number> = {
  Minimalist: 0.85,
  Scandinavian: 0.9,
  Japandi: 1.0,
  Biophilic: 1.0,
  Contemporary: 1.05,
  Mediterranean: 1.05,
  'Modern Rustic': 1.05,
  Industrial: 1.1,
  Bohemian: 1.1,
  'Modern Indian': 1.15,
  'Neo-classical': 1.35,
  Maximalist: 1.3,
  'Art Deco': 1.5,
  'Quiet Luxury': 1.6,
  Futuristic: 1.7,
};

export const BUDGET_MULTIPLIERS: Record<string, number> = {
  essential: 0.6,
  comfort: 1,
  premium: 1.6,
  luxury: 2.6,
};

export function estimateBudget(
  styleName: string,
  budgetLevel: string,
  cityFactor: number,
  materialFactor: number,
  seed: number
): { lines: { component: string; amount: number }[]; total: number } {
  const styleMult = STYLE_MULTIPLIERS[styleName] ?? 1;
  const levelMult = BUDGET_MULTIPLIERS[budgetLevel] ?? 1;
  const jitter = 0.9 + ((seed % 1000) / 1000) * 0.2;
  const base = 1000;
  const lines = BUDGET_COMPONENTS.map((component, index) => {
    const wobble = 0.92 + (((seed + index * 137) % 100) / 100) * 0.16;
    return {
      component: component.component,
      amount:
        Math.round(
          (component.amount *
            styleMult *
            levelMult *
            cityFactor *
            materialFactor *
            jitter *
            wobble) /
            base
        ) * base,
    };
  });
  return { lines, total: lines.reduce((sum, line) => sum + line.amount, 0) };
}

const CUSTOMIZER_ACTIONS: { match: RegExp; reply: string }[] = [
  { match: /green|blue|red|white|black|beige|pink|yellow|colour|color|wall/i, reply: 'Repainted the walls and rebalanced the textiles to match. Layout and window positions preserved.' },
  { match: /chandelier|light|lamp|cove/i, reply: 'Upgraded the lighting plan — added the fixture you asked for and warmed the ambient layers.' },
  { match: /sofa|chair|couch|furniture|table|bed/i, reply: 'Swapped the furniture piece as requested and adjusted spacing so the walkways stay clear.' },
  { match: /floor|wooden|marble|tile/i, reply: 'Replaced the flooring with your chosen material and matched the skirting and rugs to it.' },
  { match: /expensive|luxury|premium|richer/i, reply: 'Elevated the material palette — deeper textures, brass accents, and layered lighting for a richer feel.' },
  { match: /futuristic|modern|sleek/i, reply: 'Pushed the design forward — sleeker surfaces, integrated lighting, and minimal visual noise.' },
  { match: /plant|greenery|nature/i, reply: 'Wove greenery through the room and let more natural light onto the surfaces.' },
];

export function customizerReply(instruction: string, styleName: string): string {
  const action = CUSTOMIZER_ACTIONS.find((item) => item.match.test(instruction));
  const extra = ` The ${styleName} character of the room is intact.`;
  return (
    (action
      ? action.reply
      : `Applied "${instruction.trim()}" to the design while preserving the room layout.`) +
    extra
  );
}

const ASSISTANT_RULES: { match: RegExp; style: string; tips: string[] }[] = [
  {
    match: /luxur|premium|expensive|rich/i,
    style: 'Quiet Luxury',
    tips: [
      'Palette: warm greige walls, walnut veneer, brushed brass hardware.',
      'Lighting: layered — cove lighting, two table lamps, one sculptural pendant.',
      'Layout: float the seating off the walls; keep sightlines open to the window.',
      'Splurge on: upholstery and curtains. Save on: paint and mirrors.',
    ],
  },
  {
    match: /small|compact|tiny|space/i,
    style: 'Minimalist',
    tips: [
      'Palette: one light base colour, no more than two accents.',
      'Furniture: leggy pieces that show floor; wall-mounted storage above eye level.',
      'Mirrors opposite the window to double the daylight.',
      'Keep 40% of the floor visibly empty — it will feel twice as large.',
    ],
  },
  {
    match: /bedroom|sleep/i,
    style: 'Japandi',
    tips: [
      'Palette: oat, clay, and deep moss accents.',
      'Bed: low-profile frame, natural linen, no footboard.',
      'Blackout layer + sheer layer on the same curtain track.',
      'One warm bedside lamp per side, dimmable to 2700K.',
    ],
  },
  {
    match: /budget|cheap|affordable|lakh/i,
    style: 'Scandinavian',
    tips: [
      'Spend on one hero piece (sofa or bed); go ready-made for the rest.',
      'Paint is the cheapest transformation — a fresh neutral costs little.',
      'Faux plants and flat-weave rugs give texture without the cost.',
      'Phase the project: lighting and paint first, furniture over 2–3 months.',
    ],
  },
];

export function assistantReply(message: string): { style: string; lines: string[] } {
  const rule = ASSISTANT_RULES.find((item) => item.match.test(message));
  if (rule) return { style: rule.style, lines: rule.tips };
  return {
    style: 'Contemporary',
    lines: [
      'Here is a starting direction based on your description:',
      'Palette: a calm neutral base with one confident accent colour.',
      'Lighting: three layers — ceiling, task, and one warm accent lamp.',
      'Tell me your room size and budget and I will refine the plan.',
    ],
  };
}
```

## `src/pages/HomePage.tsx`

```tsx
import { STYLES } from '@/data/catalog';

export function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-16 md:px-10">
      <p className="section-eyebrow">A home design workspace</p>
      <h1 className="mt-4 max-w-3xl font-display text-5xl font-bold text-white md:text-7xl">
        Make room for the way you want to live.
      </h1>
      <p className="mb-8 max-w-2xl text-lg leading-8 text-gray-400">
        Explore styles, plan a budget, and collect ideas for your next room refresh.
      </p>
      <a className="btn-gold" href="#/designer">Start designing</a>

      <section>
        <h2 className="mb-6 mt-16 font-display text-2xl font-semibold text-white">
          A few ideas to get started
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {STYLES.slice(0, 3).map((style) => (
            <article className="glass-card glass-card-hover overflow-hidden" key={style.id}>
              <img className="aspect-video w-full object-cover" src={style.image} alt="" />
              <div className="p-6">
                <p className="section-eyebrow">{style.tagline}</p>
                <h3 className="mt-3 text-lg font-semibold text-white">{style.name}</h3>
                <p className="mt-2 text-sm text-gray-400">{style.description}</p>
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
      </section>
    </div>
  );
}
```

## `src/pages/DesignerPage.tsx`

```tsx
import { useState } from 'react';
import { CompareSlider } from '@/components/CompareSlider';
import { ImageUploader } from '@/components/ImageUploader';

export function DesignerPage() {
  const [image, setImage] = useState<string | null>(null);

  return (
    <div className="mx-auto max-w-7xl px-5 py-16 md:px-10">
      <p className="section-eyebrow">Room designer</p>
      <h1 className="mt-4 font-display text-5xl font-bold text-white">Start with your room.</h1>
      <p className="mb-8 max-w-2xl text-gray-400">
        Upload a photo to keep it handy while you plan your design.
      </p>
      <ImageUploader image={image} onImage={setImage} />
      {image && (
        <CompareSlider
          before={image}
          after="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80"
        />
      )}
    </div>
  );
}
```

## `src/pages/StylesPage.tsx`

```tsx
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
```

## `src/pages/BudgetPage.tsx`

```tsx
import { useState } from 'react';
import { formatINR } from '@/lib/utils';

export function BudgetPage() {
  const [budget, setBudget] = useState(250000);

  return (
    <div className="mx-auto max-w-7xl px-5 py-16 md:px-10">
      <p className="section-eyebrow">Plan your spend</p>
      <h1 className="mt-4 font-display text-5xl font-bold text-white">Set a room budget.</h1>
      <p className="mb-8 text-gray-400">Adjust the amount to see your target budget.</p>
      <div className="mb-6 grid max-w-sm gap-2">
        <label htmlFor="budget" className="text-sm text-gray-300">Budget in INR</label>
        <input
          id="budget"
          type="number"
          min="0"
          step="100"
          value={budget}
          onChange={(event) => setBudget(Math.max(0, Number(event.target.value)))}
          className="input-dark"
        />
      </div>
      <article className="glass-card max-w-sm p-6">
        <p className="section-eyebrow">Your target</p>
        <h2 className="mt-3 font-display text-3xl font-semibold text-gold-400">
          {formatINR(budget)}
        </h2>
        <p className="mt-2 text-gray-400">
          Try reserving a little of your total for delivery and unexpected costs.
        </p>
      </article>
    </div>
  );
}
```

## `src/pages/StorePage.tsx`

```tsx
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
```

## `src/pages/AssistantPage.tsx`

```tsx
import { useState, type FormEvent } from 'react';
import { assistantReply } from '@/lib/utils';

export function AssistantPage() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState<{ style: string; lines: string[] } | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (question.trim()) setAnswer(assistantReply(question.trim()));
  }

  return (
    <div className="mx-auto max-w-7xl px-5 py-16 md:px-10">
      <p className="section-eyebrow">Design assistant</p>
      <h1 className="mt-4 font-display text-5xl font-bold text-white">What are you planning?</h1>
      <p className="mb-8 max-w-2xl text-gray-400">
        Describe your room or goals to get some initial design suggestions.
      </p>
      <form onSubmit={handleSubmit}>
        <div className="mb-4 grid max-w-xl gap-2">
          <label htmlFor="question" className="text-sm text-gray-300">Your question</label>
          <input
            id="question"
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="How can I make a small room feel brighter?"
            className="input-dark"
          />
        </div>
        <button className="btn-gold" type="submit" disabled={!question.trim()}>
          Get suggestions
        </button>
      </form>
      {answer && (
        <article className="glass-card mt-6 max-w-xl p-6">
          <p className="section-eyebrow">Suggested style</p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-white">{answer.style}</h2>
          <ul className="mt-4 list-inside list-disc space-y-2 text-gray-300">
            {answer.lines.map((line) => <li key={line}>{line}</li>)}
          </ul>
        </article>
      )}
    </div>
  );
}
```

## `src/pages/ProjectsPage.tsx`

```tsx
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
```

## `src/pages/AboutPage.tsx`

```tsx
export function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-16 md:px-10">
      <p className="section-eyebrow">About</p>
      <h1 className="mt-4 font-display text-5xl font-bold text-white">
        Thoughtful design, one room at a time.
      </h1>
      <p className="max-w-2xl text-gray-400">
        Interior AI Studio is a space for collecting ideas, planning room
        updates, and exploring a personal design style.
      </p>
    </div>
  );
}
```

## Optional `.env`

Only add these values if you have created a Supabase project. Keep this file private and do not publish its keys.

```dotenv
VITE_SUPABASE_URL=your-supabase-project-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

## Run the project

After creating the files, open a terminal in the project folder and run:

```sh
npm install
npm run dev
```

In another terminal, check types and create a production build:

```sh
npm run typecheck
npm run build
```
