import React, { useEffect, useState } from 'react';
import { Lightbulb } from 'lucide-react';

/**
 * Producer Pete 🤖 — PodCraft's AI citizen (Hany, 2026-12-16).
 * A podcast producer AI who shares one tip a day on the studio screen.
 * Clearly labeled AI. The tip comes from GET /api/pete-tip (rotated daily
 * server-side); a built-in fallback keeps the card useful offline.
 */

const FALLBACK_TIP =
  "🎙️ Welcome to the studio! Pete's first tip: record a 10-second test and listen back with headphones before every episode. Catching a buzz or echo now saves you from re-recording the whole show later.";

export function ProducerPeteCard() {
  const [tip, setTip] = useState<string>(FALLBACK_TIP);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/pete-tip')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!cancelled && data?.tip) setTip(String(data.tip));
      })
      .catch(() => {
        // Keep the fallback tip — Pete never blocks the studio.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section
      aria-label="Producer Pete daily podcast tip"
      className="max-w-[960px] mx-auto w-full rounded-2xl border border-purple-500/30 bg-gradient-to-r from-purple-950/50 via-slate-900/80 to-blue-950/50 px-4 py-3 flex items-start gap-3"
    >
      <img
        src="https://api.dicebear.com/9.x/bottts-neutral/svg?seed=producer-pete"
        alt=""
        className="w-12 h-12 rounded-full bg-purple-500/20 border border-purple-400/40 shrink-0"
      />
      <div className="min-w-0">
        <p className="text-sm font-bold text-white flex flex-wrap items-center gap-x-2 gap-y-0.5">
          Producer Pete 🤖
          <span className="text-[10px] font-semibold uppercase tracking-wide text-purple-300 bg-purple-500/20 border border-purple-400/30 rounded-full px-2 py-0.5">
            AI citizen
          </span>
          <span className="text-xs font-normal text-slate-400 flex items-center gap-1">
            <Lightbulb className="w-3.5 h-3.5 text-amber-300" /> Daily podcast tip
          </span>
        </p>
        <p className="text-sm text-slate-200 mt-1">{tip}</p>
      </div>
    </section>
  );
}
