import React, { useState } from 'react';
import { Search, Code2, Terminal, Cpu, Cloud, Sparkles } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

export const SkillsSection: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDomain, setSelectedDomain] = useState<string>('All');

  const domainIcons: Record<string, React.ReactNode> = {
    'Frontend & Modern Web': <Code2 className="w-4 h-4 text-cyan-500" />,
    'Backend & Distributed Systems': <Terminal className="w-4 h-4 text-emerald-500" />,
    'AI, LLMs & Intelligent Tooling': <Cpu className="w-4 h-4 text-violet-500" />,
    'Cloud, Infrastructure & DevOps': <Cloud className="w-4 h-4 text-amber-500" />,
  };

  const domainTabs = ['All', ...SKILL_CATEGORIES.map((c) => c.title)];

  const filteredCategories = SKILL_CATEGORIES.filter((category) => {
    if (selectedDomain !== 'All' && category.title !== selectedDomain) return false;
    return true;
  }).map((category) => {
    if (!searchQuery.trim()) return category;
    const matchingSkills = category.skills.filter(
      (s) =>
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.highlight.toLowerCase().includes(searchQuery.toLowerCase())
    );
    return {
      ...category,
      skills: matchingSkills,
    };
  }).filter((category) => category.skills.length > 0);

  return (
    <section id="skills" className="py-20 md:py-28 border-t border-zinc-200 dark:border-zinc-800/80">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
              Technical Capabilities
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 font-display">
              Core Skills & Engineering Stack
            </h2>
          </div>

          {/* Search bar & filter */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none" />
              <input
                type="text"
                placeholder="Search skills (e.g. React, Rust, Kafka)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-64 pl-9 pr-3 py-1.5 text-xs bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-1 focus:ring-zinc-400 dark:focus:ring-zinc-600 transition-all"
              />
            </div>
          </div>
        </div>

        {/* Domain Filter Buttons */}
        <div className="flex items-center gap-1.5 mb-10 overflow-x-auto pb-2">
          {domainTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setSelectedDomain(tab)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                selectedDomain === tab
                  ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 shadow-sm'
                  : 'bg-zinc-100 dark:bg-zinc-900/60 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 border border-zinc-200 dark:border-zinc-800'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Categorized Skills Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {filteredCategories.map((category) => (
            <div
              key={category.title}
              className="p-6 sm:p-7 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 flex flex-col justify-between"
            >
              <div>
                {/* Domain Header */}
                <div className="flex items-center gap-2 mb-2">
                  {domainIcons[category.title] || <Sparkles className="w-4 h-4 text-zinc-400" />}
                  <h3 className="text-base font-semibold text-zinc-950 dark:text-zinc-50 font-display">
                    {category.title}
                  </h3>
                </div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-6">
                  {category.description}
                </p>

                {/* Skills List */}
                <div className="space-y-3">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-950/50 border border-zinc-200/70 dark:border-zinc-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 font-mono">
                            {skill.name}
                          </span>
                          <span
                            className={`text-[10px] font-mono px-1.5 py-0.2 rounded border ${
                              skill.level === 'Expert'
                                ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'
                                : 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20'
                            }`}
                          >
                            {skill.level}
                          </span>
                        </div>
                        <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">
                          {skill.highlight}
                        </p>
                      </div>

                      <div className="text-[11px] font-mono text-zinc-400 dark:text-zinc-500 shrink-0">
                        {skill.experienceYears}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Engineering Philosophy Cards (Clean typography, no slop) */}
        <div className="p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/30">
          <div className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
            Engineering Principles
          </div>
          <h3 className="text-xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 font-display mb-6">
            How I Think About Software Systems
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="space-y-1">
              <span className="font-mono text-xs text-zinc-400">01.</span>
              <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                Deterministic State
              </h4>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Systems fail when state mutations are implicit. Explicit state machines and append-only ledgers eliminate edge-case bugs.
              </p>
            </div>

            <div className="space-y-1">
              <span className="font-mono text-xs text-zinc-400">02.</span>
              <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                Sub-50ms Latency
              </h4>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Zero-latency feedback isn't just UX—it changes how users interact with software. Optimistic mutations and edge forwarders.
              </p>
            </div>

            <div className="space-y-1">
              <span className="font-mono text-xs text-zinc-400">03.</span>
              <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                Strict Type Contracts
              </h4>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Schemas should serve as living documentation between frontend and backend. Eliminate guesswork through shared definitions.
              </p>
            </div>

            <div className="space-y-1">
              <span className="font-mono text-xs text-zinc-400">04.</span>
              <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                Pragmatic Simplicity
              </h4>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Boring, proven technology wins over trendy hype. Deliver business leverage first, optimize bottlenecks when measured.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
