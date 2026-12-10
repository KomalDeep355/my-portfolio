import React, { useState } from 'react';
import { Trophy, Award, BookOpen, Mic, ExternalLink, CheckCircle } from 'lucide-react';
import { Achievement, ACHIEVEMENTS_DATA } from '../data/portfolioData';

export const AchievementsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeAchievement, setActiveAchievement] = useState<Achievement | null>(null);

  const categories = ['All', 'Award', 'Open Source', 'Certification', 'Speaking', 'Impact'];

  const filteredAchievements =
    selectedCategory === 'All'
      ? ACHIEVEMENTS_DATA
      : ACHIEVEMENTS_DATA.filter((a) => a.category === selectedCategory);

  const getCategoryIcon = (category: Achievement['category']) => {
    switch (category) {
      case 'Award':
        return <Trophy className="w-4 h-4 text-amber-500" />;
      case 'Open Source':
        return <BookOpen className="w-4 h-4 text-cyan-500" />;
      case 'Certification':
        return <Award className="w-4 h-4 text-emerald-500" />;
      case 'Speaking':
        return <Mic className="w-4 h-4 text-violet-500" />;
      case 'Impact':
        return <CheckCircle className="w-4 h-4 text-rose-500" />;
    }
  };

  return (
    <section id="achievements" className="py-20 md:py-28 border-t border-zinc-200 dark:border-zinc-800/80">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
              Recognition & Honors
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 font-display">
              Achievements & Industry Milestones
            </h2>
          </div>

          {/* Filter tabs */}
          <div className="flex items-center gap-1 p-1 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-x-auto max-w-full">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-100 shadow-sm'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                {cat === 'All' ? 'All Milestones' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* 3-Column Grid for Achievements */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAchievements.map((item, index) => (
            <div
              key={item.id}
              onClick={() => setActiveAchievement(item)}
              className="cursor-pointer group relative p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 hover:border-zinc-400 dark:hover:border-zinc-700 hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div>
                {/* Header row with editorial index & category icon */}
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs text-zinc-400">
                    0{index + 1}.
                  </span>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                    {getCategoryIcon(item.category)}
                    <span>{item.category}</span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-100 mb-2 group-hover:text-zinc-700 dark:group-hover:text-zinc-300 transition-colors">
                  {item.title}
                </h3>

                {/* Issuer and Year unboxed */}
                <div className="text-xs text-zinc-500 dark:text-zinc-400 mb-4 font-mono">
                  <span>{item.issuer}</span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span>{item.year}</span>
                </div>

                {/* Narrative description */}
                <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed line-clamp-3 mb-6">
                  {item.description}
                </p>
              </div>

              {/* Bottom footer with impact metric and verification */}
              <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-xs">
                <span className="font-semibold text-zinc-900 dark:text-zinc-100 font-mono">
                  {item.impactMetric}
                </span>

                <span className="inline-flex items-center gap-1 text-zinc-400 dark:text-zinc-500 group-hover:text-zinc-900 dark:group-hover:text-zinc-200 transition-colors">
                  <span>Details</span>
                  <ExternalLink className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Achievement Detail Lightbox Modal */}
      {activeAchievement && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveAchievement(null);
          }}
        >
          <div className="relative w-full max-w-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6 text-zinc-900 dark:text-zinc-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                {getCategoryIcon(activeAchievement.category)}
                <span>{activeAchievement.category}</span>
                <span aria-hidden="true">·</span>
                <span>{activeAchievement.year}</span>
              </div>

              <button
                onClick={() => setActiveAchievement(null)}
                className="text-xs text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
              >
                Close (ESC)
              </button>
            </div>

            <div>
              <h3 className="text-xl font-bold tracking-tight font-display mb-1">
                {activeAchievement.title}
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 font-mono">
                Awarded by {activeAchievement.issuer}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200/80 dark:border-zinc-800">
              <div className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-1">
                Impact Highlight
              </div>
              <div className="text-lg font-bold font-display text-zinc-900 dark:text-zinc-100">
                {activeAchievement.impactMetric}
              </div>
            </div>

            <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
              {activeAchievement.description}
            </p>

            {activeAchievement.credentialId && (
              <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                Verification Credential ID:{' '}
                <span className="text-zinc-900 dark:text-zinc-200 select-all">
                  {activeAchievement.credentialId}
                </span>
              </div>
            )}

            <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex justify-end gap-3">
              {activeAchievement.verificationUrl && (
                <a
                  href={activeAchievement.verificationUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-800 rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors inline-flex items-center gap-1.5"
                >
                  <span>View on GitHub</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
              <button
                onClick={() => setActiveAchievement(null)}
                className="px-4 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-800 rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
