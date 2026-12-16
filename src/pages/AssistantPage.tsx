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
