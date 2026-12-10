import React from 'react';
import { Check, Clock, ArrowRight } from 'lucide-react';
import { FREELANCE_SERVICES } from '../data/portfolioData';

interface FreelanceSectionProps {
  onSelectServiceForInquiry: (serviceTitle: string, estimatedScope: string) => void;
}

export const FreelanceSection: React.FC<FreelanceSectionProps> = ({ onSelectServiceForInquiry }) => {
  return (
    <section id="services" className="py-20 md:py-28 border-t border-zinc-200 dark:border-zinc-800/80">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl mb-14">
          <div className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
            Freelance Projects & Collaborations
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 font-display mb-4">
            Let’s build something useful.
          </h2>
          <p className="text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
            Have an idea for an AI-powered application, machine learning solution, NLP workflow or software product?
            Let’s discuss the problem, explore the technical approach and define a practical scope together.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FREELANCE_SERVICES.map((service, index) => (
            <article
              key={service.id}
              className="p-7 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 flex flex-col justify-between hover:border-zinc-400 dark:hover:border-zinc-700 transition-all shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <span className="font-mono text-xs text-zinc-400">
                    {String(index + 1).padStart(2, '0')}.
                  </span>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{service.timeline}</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 font-display mb-3">
                  {service.title}
                </h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed mb-5">
                  {service.description}
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed mb-6">
                  <span className="font-semibold text-zinc-700 dark:text-zinc-300">Ideal for:</span>{' '}
                  {service.idealFor}
                </p>

                <div className="space-y-3 mb-8">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                    Potential Deliverables
                  </div>
                  {service.deliverables.map((deliverable, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-zinc-700 dark:text-zinc-300">
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{deliverable}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-4">
                <div>
                  <div className="text-[10px] font-mono text-zinc-400 uppercase">Investment</div>
                  <div className="text-sm font-semibold font-mono text-zinc-900 dark:text-zinc-100">Custom scope</div>
                </div>
                <button
                  onClick={() => onSelectServiceForInquiry(
                    service.title,
                    `I'd like to discuss a project involving ${service.title}.`
                  )}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-white dark:text-zinc-950 bg-zinc-900 dark:bg-zinc-100 rounded-lg hover:bg-zinc-800 dark:hover:bg-white transition-colors shrink-0"
                >
                  <span>Book Inquiry</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
