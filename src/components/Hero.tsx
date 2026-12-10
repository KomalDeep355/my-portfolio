import React, { useState } from 'react';
import { ArrowDown, ArrowUpRight, Copy, Check, Github, Linkedin, Mail, ShieldCheck } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE_DATA.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden">
      {/* Background subtle radial glow (strictly low saturation, monochromatic) */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-zinc-800/15 dark:bg-zinc-800/25 blur-[120px] pointer-events-none rounded-full"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Split Screen 2-Column Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Typographic Hierarchy */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Status indicator - Clean unboxed text with subtle separator */}
            <div className="inline-flex items-center gap-2 text-xs font-mono text-zinc-600 dark:text-zinc-400 mb-6 tracking-wide">
              <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
              <span>Open to Opportunities & Freelance Projects</span>
              <span aria-hidden="true">·</span>
              <span>2026</span>
            </div>

            {/* Display Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 leading-[1.08] text-balance mb-6 font-display">
              Software Engineer & AI / ML Engineer.
            </h1>

            {/* Body Copy */}
            <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-2xl mb-8">
              Hi, I’m <span className="text-zinc-900 dark:text-zinc-100 font-medium">Komal Deep</span>.
              I build AI-powered applications, explore machine learning and NLP, and turn
              research-driven ideas into practical software.
            </p>

            {/* Action Row */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white dark:text-zinc-950 bg-zinc-900 dark:bg-zinc-100 rounded-lg hover:bg-zinc-800 dark:hover:bg-white transition-colors shadow-sm"
              >
                <span>Explore Works</span>
                <ArrowDown className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenResume}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-zinc-800 dark:text-zinc-200 bg-zinc-100 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors shadow-sm"
              >
                <span>View Full Resume</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors"
              >
                <span>Hire For Freelance</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Direct Connect & Socials */}
            <div className="flex flex-wrap items-center gap-6 pt-6 border-t border-zinc-200 dark:border-zinc-800/80 text-xs text-zinc-500 dark:text-zinc-400">
              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors font-mono"
                title="Click to copy email address"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Mail className="w-3.5 h-3.5" />}
                <span>{PROFILE_DATA.email}</span>
                <span className="text-[10px] text-zinc-400 dark:text-zinc-500">{copied ? '(Copied!)' : '(Copy)'}</span>
              </button>

              <div className="flex items-center gap-4">
                <a
                  href={PROFILE_DATA.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>

                {PROFILE_DATA.linkedin && (
                  <a
                    href={PROFILE_DATA.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors"
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                    <span>LinkedIn</span>
                  </a>
                )}
                {PROFILE_DATA.devto && (
                  <a
                    href={PROFILE_DATA.devto}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors"
                  >
                    <span>Dev.to</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: High-Fidelity Editorial Visual Container */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-sm sm:max-w-md aspect-square rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-900 shadow-2xl group">
              <img
                src="/src/assets/images/hero_portrait_minimalist_1794217009846.jpg"
                alt="Komal Deep — Software Engineer and AI/ML Engineer"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale contrast-110 group-hover:scale-102 transition-transform duration-500"
              />

              {/* Bottom Subtle Overlay Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/85 via-zinc-950/20 to-transparent flex flex-col justify-end p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white text-sm font-semibold tracking-tight">{PROFILE_DATA.name}</p>
                    <p className="text-zinc-400 text-xs font-mono">{PROFILE_DATA.location}</p>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] font-mono text-zinc-400 bg-zinc-900/80 px-2.5 py-1 rounded-md border border-zinc-700/60 backdrop-blur-sm">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Applied AI · NLP</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Quantitative Rigor Strip Below Split */}
        <div className="mt-16 pt-10 border-t border-zinc-200 dark:border-zinc-800/80">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {PROFILE_DATA.stats.map((stat, idx) => (
              <div key={idx} className="flex flex-col">
                <span className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 font-display tabular-nums">
                  {stat.value}
                </span>
                <span className="text-xs text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mt-1 font-mono">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
