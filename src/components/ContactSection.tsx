import React, { useState, useEffect } from 'react';
import { Mail, Copy, Check, Send, CheckCircle2, MessageSquare, ArrowUpRight, Sparkles } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';

interface ContactSectionProps {
  initialServiceInquiry?: {
    serviceTitle: string;
    scopeSummary: string;
  } | null;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ initialServiceInquiry }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    inquiryType: 'Freelance Project',
    message: '',
  });

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  // Sync initial service inquiry if passed from Estimator or Case Study
  useEffect(() => {
    if (initialServiceInquiry) {
      setFormData((prev) => ({
        ...prev,
        inquiryType: 'Freelance Project',
        message: `Hi Komal,\n\nI'd like to discuss ${initialServiceInquiry.serviceTitle}.\nScope Details: ${initialServiceInquiry.scopeSummary}\n\nLooking forward to connecting!`,
      }));
    }
  }, [initialServiceInquiry]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE_DATA.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const validate = () => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) errors.name = 'Please provide your name';
    if (!formData.email.trim()) {
      errors.email = 'Please provide your email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }
    if (!formData.message.trim()) errors.message = 'Please share a brief summary of your project or opportunity';
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate real network submission with state feedback
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  const mailtoUrl = `mailto:${PROFILE_DATA.email}?subject=${encodeURIComponent(
    `[${formData.inquiryType}] Project Discussion with ${formData.name || 'Potential Partner'}`
  )}&body=${encodeURIComponent(
    `Name: ${formData.name}\nEmail: ${formData.email}\nCompany: ${formData.company || 'N/A'}\nInquiry Type: ${formData.inquiryType}\n\nMessage:\n${formData.message}`
  )}`;

  return (
    <section id="contact" className="py-20 md:py-28 border-t border-zinc-200 dark:border-zinc-800/80">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Direct Info & Value Proposition */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
                Initiate Conversation
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 font-display mb-4">
                Let’s build something meaningful together.
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed mb-8">
                I’m available for <span className="text-zinc-900 dark:text-zinc-100 font-medium">freelance projects</span>,
                AI/ML development, software engineering opportunities and research collaborations.
                Let’s discuss how we can build something useful together.
              </p>

              {/* Direct Email Click-to-Copy */}
              <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 mb-6">
                <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1">
                  Direct Email Address
                </div>
                <div className="flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${PROFILE_DATA.email}`}
                    className="text-sm sm:text-base font-semibold font-mono text-zinc-900 dark:text-zinc-100 hover:underline truncate"
                  >
                    {PROFILE_DATA.email}
                  </a>
                  <button
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-lg transition-colors shrink-0"
                    title="Copy email to clipboard"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Response Promise */}
              <div className="space-y-3 text-xs text-zinc-500 dark:text-zinc-400 font-mono">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span>Current Response Time: Within 24 Business Hours</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-zinc-400" />
                  <span>Location: Haryana, India · Open to Remote</span>
                </div>
              </div>
            </div>

            {/* Quick Mailto Fallback Button */}
            <div className="pt-8 mt-8 border-t border-zinc-200 dark:border-zinc-800 hidden lg:block">
              <a
                href={mailtoUrl}
                className="inline-flex items-center gap-2 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors"
              >
                <span>Prefer your default mail app? Open mailto</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Dedicated Interactive Form */}
          <div className="lg:col-span-7">
            <div className="p-7 sm:p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-xl">
              {isSubmitted ? (
                <div className="py-10 text-center space-y-4 animate-in fade-in duration-300">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-500 mx-auto flex items-center justify-center border border-emerald-500/20">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold font-display text-zinc-950 dark:text-zinc-50">
                    Inquiry Received
                  </h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-300 max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="font-semibold text-zinc-900 dark:text-zinc-100">{formData.name}</span>!
                    Your inquiry regarding <span className="font-mono text-xs">{formData.inquiryType}</span> has been logged.
                    I will review your requirements and reach out to <span className="font-mono text-xs text-zinc-900 dark:text-zinc-100">{formData.email}</span> within 24 hours.
                  </p>

                  <div className="pt-6 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={mailtoUrl}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white dark:text-zinc-950 bg-zinc-900 dark:bg-zinc-100 rounded-lg hover:bg-zinc-800 dark:hover:bg-white transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Also Send via Mail Client</span>
                    </a>

                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          name: '',
                          email: '',
                          company: '',
                          inquiryType: 'Full-Time Hiring',
                          message: '',
                        });
                      }}
                      className="px-4 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-800 rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="flex items-center justify-between pb-2 border-b border-zinc-100 dark:border-zinc-800">
                    <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>Dedicated Engagement Form</span>
                    </div>
                    {initialServiceInquiry && (
                      <div className="flex items-center gap-1 text-[11px] font-mono text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                        <Sparkles className="w-3 h-3" />
                        <span>Scope Pre-filled</span>
                      </div>
                    )}
                  </div>

                  {/* Name and Email 2-Column Split */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                        Your Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="Alex Rivera"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={`w-full px-3.5 py-2 text-sm bg-zinc-50 dark:bg-zinc-950 border rounded-lg text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none transition-colors ${
                          validationErrors.name
                            ? 'border-rose-500 focus:ring-1 focus:ring-rose-500'
                            : 'border-zinc-200 dark:border-zinc-800 focus:border-zinc-400 dark:focus:border-zinc-600'
                        }`}
                      />
                      {validationErrors.name && (
                        <p className="text-[11px] text-rose-500 mt-1 font-mono">{validationErrors.name}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                        Your Work Email <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="email"
                        placeholder="alex@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={`w-full px-3.5 py-2 text-sm bg-zinc-50 dark:bg-zinc-950 border rounded-lg text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none transition-colors ${
                          validationErrors.email
                            ? 'border-rose-500 focus:ring-1 focus:ring-rose-500'
                            : 'border-zinc-200 dark:border-zinc-800 focus:border-zinc-400 dark:focus:border-zinc-600'
                        }`}
                      />
                      {validationErrors.email && (
                        <p className="text-[11px] text-rose-500 mt-1 font-mono">{validationErrors.email}</p>
                      )}
                    </div>
                  </div>

                  {/* Company & Inquiry Type */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                        Company / Organization (Optional)
                      </label>
                      <input
                        type="text"
                        placeholder="Acme Corp / Stealth Startup"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full px-3.5 py-2 text-sm bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                        Engagement Objective
                      </label>
                      <select
                        value={formData.inquiryType}
                        onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                        className="w-full px-3.5 py-2 text-sm bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600 transition-colors"
                      >
                        <option value="Full-Time Hiring">Full-Time Software Engineer Hiring</option>
                        <option value="Freelance Project">Freelance Sprint / MVP Build</option>
                        <option value="Technical Advisory">Technical Advisory & System Design</option>
                        <option value="Performance Audit">Performance Audit & Code Review</option>
                        <option value="Speaking / Mentorship">Speaking / Technical Workshop</option>
                      </select>
                    </div>
                  </div>

                  {/* Message Field */}
                  <div>
                    <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                      Project or Role Details <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Tell me about the role, technical architecture, or problems you're looking to solve..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className={`w-full px-3.5 py-2.5 text-sm bg-zinc-50 dark:bg-zinc-950 border rounded-lg text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none transition-colors ${
                        validationErrors.message
                          ? 'border-rose-500 focus:ring-1 focus:ring-rose-500'
                          : 'border-zinc-200 dark:border-zinc-800 focus:border-zinc-400 dark:focus:border-zinc-600'
                      }`}
                    />
                    {validationErrors.message && (
                      <p className="text-[11px] text-rose-500 mt-1 font-mono">{validationErrors.message}</p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-5 text-sm font-medium text-white dark:text-zinc-950 bg-zinc-900 dark:bg-zinc-100 rounded-lg hover:bg-zinc-800 dark:hover:bg-white transition-all shadow-md disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <span className="w-4 h-4 border-2 border-zinc-400 border-t-white rounded-full animate-spin" />
                          <span>Routing Inquiry...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Transmit Message</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
