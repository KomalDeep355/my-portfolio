import React, { useEffect, useState } from 'react';
import { X, Printer, Copy, Check, Download, ExternalLink, Mail, MapPin } from 'lucide-react';
import { PROFILE_DATA, RESUME_DATA } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copiedMd, setCopiedMd] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleCopyMarkdown = () => {
    const md = `# ${PROFILE_DATA.name} - ${PROFILE_DATA.tagline}
Email: ${PROFILE_DATA.email} | Location: ${PROFILE_DATA.location}
GitHub: ${PROFILE_DATA.github} | LinkedIn: ${PROFILE_DATA.linkedin} | Dev.to: ${PROFILE_DATA.devto}

## Summary
${RESUME_DATA.summary}

${RESUME_DATA.experience.length > 0 ? `## Professional Experience
${RESUME_DATA.experience.map(
    (exp) => `### ${exp.role} — ${exp.company} (${exp.period})
Location: ${exp.location}
${exp.highlights.map((h) => `- ${h}`).join('\n')}`
  ).join('\n\n')}` : ''}

## Education
${RESUME_DATA.education
  .map(
    (edu) => `### ${edu.degree} — ${edu.institution} (${edu.period})
${edu.honors}`
  )
  .join('\n\n')}

## Certifications
${RESUME_DATA.certifications.map((c) => `- ${c}`).join('\n')}

## Research & Conference Presentations
${RESUME_DATA.research.map((item) => `- ${item.title} — ${item.conference} (${item.date})`).join('\n')}

## Positions of Responsibility
${RESUME_DATA.leadership.map((item) => `- ${item}`).join('\n')}
`;

    navigator.clipboard.writeText(md);
    setCopiedMd(true);
    setTimeout(() => setCopiedMd(false), 2000);
  };

  const handleDownloadJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(RESUME_DATA, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `Resume_${PROFILE_DATA.name.replace(/\s+/g, '_')}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-resume-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 overflow-y-auto bg-zinc-950/85 backdrop-blur-md animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-4xl max-h-[92vh] bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-zinc-900 dark:text-zinc-100 my-auto">
        {/* Sticky Action Toolbar */}
        <div className="no-print px-6 py-3.5 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between shrink-0 bg-zinc-50 dark:bg-zinc-900/90 backdrop-blur-sm z-10">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-medium text-zinc-600 dark:text-zinc-400">
              Curriculum Vitae · ATS Optimized
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-200 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors shadow-sm"
              title="Print or Save as PDF"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>

            <button
              onClick={handleCopyMarkdown}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-200 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors shadow-sm"
              title="Copy as Markdown for ATS/Email"
            >
              {copiedMd ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedMd ? 'Copied MD' : 'Copy MD'}</span>
            </button>

            <button
              onClick={handleDownloadJSON}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-200 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors shadow-sm"
              title="Export JSON format"
            >
              <Download className="w-3.5 h-3.5" />
              <span>JSON</span>
            </button>

            <button
              onClick={onClose}
              aria-label="Close resume"
              className="p-1.5 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors ml-2"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Resume Content Sheet */}
        <div id="printable-resume" className="overflow-y-auto p-6 sm:p-10 space-y-8 print:p-0 print:space-y-6">
          {/* Resume Header */}
          <div className="border-b border-zinc-200 dark:border-zinc-800 pb-6 print:pb-4">
            <h1 id="modal-resume-title" className="text-3xl font-bold font-display tracking-tight text-zinc-950 dark:text-zinc-50 mb-1">
              {PROFILE_DATA.name}
            </h1>
            <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-3">
              {PROFILE_DATA.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs font-mono text-zinc-600 dark:text-zinc-400">
              <span className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5" />
                <a href={`mailto:${PROFILE_DATA.email}`} className="hover:underline">
                  {PROFILE_DATA.email}
                </a>
              </span>
              <span aria-hidden="true">·</span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                <span>{PROFILE_DATA.location}</span>
              </span>
              <span aria-hidden="true">·</span>
              <span>
                <a href={PROFILE_DATA.github} target="_blank" rel="noreferrer" className="hover:underline inline-flex items-center gap-0.5">
                  github.com/KomalDeep355 <ExternalLink className="w-2.5 h-2.5 ml-0.5 no-print" />
                </a>
              </span>
              <span aria-hidden="true">·</span>
              {PROFILE_DATA.linkedin && (
                <span>
                  <a href={PROFILE_DATA.linkedin} target="_blank" rel="noreferrer" className="hover:underline inline-flex items-center gap-0.5">
                    LinkedIn <ExternalLink className="w-2.5 h-2.5 ml-0.5 no-print" />
                  </a>
                </span>
              )}
              {PROFILE_DATA.devto && (
                <span>
                  <a href={PROFILE_DATA.devto} target="_blank" rel="noreferrer" className="hover:underline inline-flex items-center gap-0.5">
                    Dev.to <ExternalLink className="w-2.5 h-2.5 ml-0.5 no-print" />
                  </a>
                </span>
              )}
            </div>
          </div>

          {/* Professional Summary */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2 font-semibold">
              Executive Summary
            </h2>
            <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
              {RESUME_DATA.summary}
            </p>
          </div>

          {RESUME_DATA.experience.length > 0 && (
            <div>
              <h2 className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-4 font-semibold">
                Professional Experience
              </h2>
              <div className="space-y-6">
                {RESUME_DATA.experience.map((exp, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                      <div>
                        <span className="text-sm font-bold text-zinc-950 dark:text-zinc-100">{exp.role}</span>
                        <span className="text-sm text-zinc-600 dark:text-zinc-400 font-medium"> · {exp.company}</span>
                      </div>
                      <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                        {exp.period} · {exp.location}
                      </div>
                    </div>
                    <ul className="list-disc list-outside ml-4 space-y-1.5 text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed">
                      {exp.highlights.map((h, hIdx) => <li key={hIdx}>{h}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education & Honors */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-3 font-semibold">
              Education
            </h2>

            <div className="space-y-3">
              {RESUME_DATA.education.map((edu, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div>
                    <div className="text-sm font-bold text-zinc-950 dark:text-zinc-100">
                      {edu.degree}
                    </div>
                    <div className="text-xs text-zinc-600 dark:text-zinc-400">
                      {edu.institution}
                    </div>
                    <div className="text-xs text-zinc-500 dark:text-zinc-400 italic mt-0.5">
                      {edu.honors}
                    </div>
                  </div>
                  <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                    {edu.period}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Research & Publications */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-3 font-semibold">
              Research & Conference Presentations
            </h2>
            <div className="space-y-3">
              {RESUME_DATA.research.map((item, idx) => (
                <div key={idx}>
                  <p className="text-sm font-semibold">{item.title}</p>
                  <p className="text-xs text-zinc-500">{item.conference} · {item.date}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Leadership & Activities */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-3 font-semibold">
              Positions of Responsibility
            </h2>
            <ul className="list-disc ml-4 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
              {RESUME_DATA.leadership.map((item, idx) => <li key={idx}>{item}</li>)}
            </ul>
          </div>

          {/* Certifications */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2 font-semibold">
              Certifications & Credentials
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-zinc-700 dark:text-zinc-300 font-mono">
              {RESUME_DATA.certifications.map((cert, idx) => (
                <div key={idx} className="flex items-center gap-2 p-2 rounded bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-800">
                  <span className="text-emerald-500 font-bold">✓</span>
                  <span>{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
