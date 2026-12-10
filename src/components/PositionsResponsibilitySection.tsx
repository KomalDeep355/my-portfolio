import React from 'react';
import { RESUME_DATA } from '../data/portfolioData';

export const PositionsResponsibilitySection: React.FC = () => {
  return (
    <section id="responsibilities" className="py-20 md:py-28 border-t border-zinc-200 dark:border-zinc-800/80">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <div className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
            Leadership & Community
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 font-display">
            Positions of Responsibility
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {RESUME_DATA.leadership.map((position, index) => (
            <article
              key={position}
              className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 p-6 flex flex-col"
            >
              <div className="text-xs font-mono text-zinc-400 mb-5">
                {String(index + 1).padStart(2, '0')}.
              </div>
              <p className="text-sm font-semibold leading-relaxed text-zinc-800 dark:text-zinc-200">
                {position}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
