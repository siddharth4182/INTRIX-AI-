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
