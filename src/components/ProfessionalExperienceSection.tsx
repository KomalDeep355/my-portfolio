import React from 'react';
import { RESUME_DATA } from '../data/portfolioData';

export const ProfessionalExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-20 md:py-28 border-t border-zinc-200 dark:border-zinc-800/80">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <div className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
            Career
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 font-display">
            Professional Experience
          </h2>
        </div>

        <div className="space-y-6">
          {RESUME_DATA.experience.map((experience, index) => (
            <article
              key={`${experience.company}-${experience.role}`}
              className="group rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 p-6 sm:p-8 hover:border-zinc-400 dark:hover:border-zinc-700 transition-colors"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-4">
                  <div className="text-xs font-mono text-zinc-400 mb-3">
                    {String(index + 1).padStart(2, '0')}.
                  </div>
                  <h3 className="text-xl font-bold text-zinc-950 dark:text-zinc-100">
                    {experience.role}
                  </h3>
                  <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400 mt-1">
                    {experience.company}
                  </p>
                  <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400 mt-3">
                    {experience.period} · {experience.location}
                  </p>
                </div>

                <ul className="lg:col-span-8 list-disc list-outside ml-4 space-y-2.5 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  {experience.highlights.map((highlight, highlightIndex) => (
                    <li key={highlightIndex}>{highlight}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
