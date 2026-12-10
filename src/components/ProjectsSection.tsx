import React, { useState } from 'react';
import { ArrowUpRight, Github, ExternalLink, ChevronRight } from 'lucide-react';
import { Project, PROJECTS_DATA } from '../data/portfolioData';

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const categories = ['All', 'Distributed Systems', 'AI & Tooling', 'Fintech & Web', 'Open Source'];
  const filteredProjects = activeCategory === 'All'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="py-20 md:py-28 border-t border-zinc-200 dark:border-zinc-800/80">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
              Selected Works & Case Studies
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 font-display">
              Production Systems & Open Source
            </h2>
          </div>

          <div className="flex items-center gap-1 p-1 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-x-auto max-w-full">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  activeCategory === category
                    ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-100 shadow-sm'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-10">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group relative rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-6 sm:p-8 transition-all duration-300 hover:border-zinc-400 dark:hover:border-zinc-700 hover:shadow-xl"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 relative aspect-[16/10] rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-950">
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                    <button
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-950 bg-white rounded-lg shadow-md hover:bg-zinc-100 transition-colors"
                    >
                      <span>Read In-Depth Case Study</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 dark:text-zinc-400 mb-2">
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.timeFrame}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.role}</span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 font-display mb-2 group-hover:text-zinc-700 dark:group-hover:text-zinc-200 transition-colors">
                      <button
                        onClick={() => onSelectProject(project)}
                        className="text-left focus-visible:outline-none"
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed mb-6">
                      {project.shortDescription}
                    </p>

                    <div className="grid grid-cols-3 gap-4 py-3 border-y border-zinc-100 dark:border-zinc-800/80 mb-6">
                      {project.metrics.map((metric, index) => (
                        <div key={index}>
                          <div className="text-lg font-bold font-display text-zinc-950 dark:text-zinc-100 tabular-nums">
                            {metric.value}
                          </div>
                          <div className="text-[11px] text-zinc-500 dark:text-zinc-400 font-mono">
                            {metric.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.techStack.slice(0, 6).map((tech, index) => (
                        <span
                          key={index}
                          className="px-2 py-0.5 text-[11px] font-mono text-zinc-600 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800/70 rounded border border-zinc-200 dark:border-zinc-750"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 6 && (
                        <span className="px-1.5 py-0.5 text-[11px] font-mono text-zinc-400">
                          +{project.techStack.length - 6} more
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pt-2">
                    <button
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-white dark:text-zinc-950 bg-zinc-900 dark:bg-zinc-100 rounded-lg hover:bg-zinc-800 dark:hover:bg-white transition-colors"
                    >
                      <span>Full Case Study</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Live Demo</span>
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>Source</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {(activeCategory === 'All' || activeCategory === 'Open Source') && (
        <section id="open-source" className="mt-20 pt-10 border-t border-zinc-200 dark:border-zinc-800">
          <div className="max-w-3xl mb-8">
            <div className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
              Community Work
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 font-display mb-3">
              Open-source Contributions
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
              Explore my public GitHub activity, including pull requests, issues and code reviews across repositories.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <a
              href="https://github.com/pulls?q=is%3Apr+author%3AKomalDeep355+is%3Amerged"
              target="_blank"
              rel="noreferrer"
              className="group p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors"
            >
              <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-2">Merged Pull Requests</div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-4">Public pull requests authored and merged under this account.</p>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-zinc-700 dark:text-zinc-300 group-hover:underline">
                View on GitHub <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </a>

            <a
              href="https://github.com/issues?q=is%3Aissue+author%3AKomalDeep355"
              target="_blank"
              rel="noreferrer"
              className="group p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors"
            >
              <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-2">Issues Opened</div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-4">Public issues created to report, discuss or improve projects.</p>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-zinc-700 dark:text-zinc-300 group-hover:underline">
                View on GitHub <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </a>

            <a
              href="https://github.com/pulls?q=is%3Apr+reviewed-by%3AKomalDeep355"
              target="_blank"
              rel="noreferrer"
              className="group p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors"
            >
              <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-2">Pull Request Reviews</div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-4">Public pull requests where this account has submitted a review.</p>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-zinc-700 dark:text-zinc-300 group-hover:underline">
                View on GitHub <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </a>
          </div>

          <p className="text-[11px] text-zinc-500 dark:text-zinc-500 mt-4">
            These are live GitHub search links, not manually counted contribution totals.
          </p>
        </section>
        )}
      </div>
    </section>
  );
};
