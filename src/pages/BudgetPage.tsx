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
