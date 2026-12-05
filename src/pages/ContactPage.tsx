import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
  Copy,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/profileData';
import { PageHeader } from '../components/PageHeader';
import { EASE_OUT_EXPO, Reveal } from '../components/MotionPrimitives';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactPage() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please provide a valid email address.';
    }
    if (form.subject.trim().length < 4) {
      nextErrors.subject = 'Please specify a brief subject (at least 4 characters).';
    }
    if (form.message.trim().length < 15) {
      nextErrors.message = 'Please enter a message of at least 15 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setForm({ name: '', email: '', subject: '', message: '' });
    setErrors({});
    setSubmitted(false);
  };

  useEffect(() => {
    if (!copiedEmail) return;
    const timer = window.setTimeout(() => setCopiedEmail(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copiedEmail]);

  const handleCopyEmail = () => {
    if (!PROFILE.email) return;
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    setCopiedEmail(true);
  };

  return (
    <div>
      <PageHeader
        kicker="Academic & Institutional Correspondence"
        title="Contact Office"
        subtitle="Connect regarding academic collaborations, keynote invitations, industry-academia partnerships, or research mentorship."
      />

      <section className="py-16 lg:py-24 bg-white dark:bg-[#0B1426]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Direct Contact Channels */}
            <Reveal className="lg:col-span-5 space-y-6">
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-[#F3F7FD] dark:bg-[#101C33] p-7 space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1746A2] dark:text-[#55A8F5] mb-2">
                    Institution Details
                  </p>
                  <h2 className="font-serif text-2xl font-semibold text-[#102A56] dark:text-white">
                    {PROFILE.name}
                  </h2>
                  <p className="text-sm font-medium text-[#202B3C] dark:text-slate-200 mt-1">
                    {PROFILE.designation}
                  </p>
                  <div className="mt-3 flex items-start gap-2.5 text-sm text-[#4A5568] dark:text-slate-300">
                    <Building2 className="w-4 h-4 text-[#1746A2] dark:text-[#55A8F5] shrink-0 mt-1" />
                    <span>{PROFILE.officeAddress}</span>
                  </div>
                </div>

                <div className="pt-5 border-t border-slate-200/90 dark:border-slate-800 space-y-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#718096] dark:text-slate-400 mb-2">
                      Direct Email
                    </p>
                    <div className="flex flex-wrap items-center gap-2.5">
                      {PROFILE.email ? (
                        <>
                          <a
                            href={`mailto:${PROFILE.email}`}
                            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#1746A2] hover:bg-[#102A56] text-white text-xs font-semibold rounded-md transition-colors"
                          >
                            <Mail className="w-4 h-4" />
                            <span>{PROFILE.email}</span>
                          </a>
                          <button
                            type="button"
                            onClick={handleCopyEmail}
                            className="inline-flex items-center gap-1.5 px-3 py-2.5 bg-white dark:bg-[#13223D] border border-slate-300 dark:border-slate-700 hover:border-[#1746A2] text-xs font-semibold text-[#102A56] dark:text-white rounded-md transition-colors cursor-pointer"
                          >
                            {copiedEmail ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-[#1746A2] dark:text-[#55A8F5]" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5 text-[#718096] dark:text-slate-400" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            disabled
                            aria-disabled="true"
                            title="Email link not provided in this sample template"
                            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#1746A2]/60 text-white/90 text-xs font-semibold rounded-md cursor-not-allowed select-none"
                          >
                            <Mail className="w-4 h-4" />
                            <span>Email Not Provided</span>
                          </button>
                          <button
                            type="button"
                            disabled
                            aria-disabled="true"
                            title="No email configured to copy"
                            className="inline-flex items-center gap-1.5 px-3 py-2.5 bg-white dark:bg-[#13223D] border border-slate-300 dark:border-slate-700 text-xs font-semibold text-[#718096] dark:text-slate-400 rounded-md cursor-not-allowed opacity-70"
                          >
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy</span>
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#718096] dark:text-slate-400 mb-2">
                      Professional Network
                    </p>
                    {PROFILE.linkedin ? (
                      <a
                        href={PROFILE.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-[#13223D] border border-slate-300 dark:border-slate-700 hover:border-[#1746A2] text-[#102A56] dark:text-white text-xs font-semibold rounded-md transition-colors"
                      >
                        <Linkedin className="w-4 h-4 text-[#1746A2] dark:text-[#55A8F5]" />
                        <span>Connect on LinkedIn</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#718096] dark:text-slate-400" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        aria-disabled="true"
                        title="LinkedIn profile link not provided in this sample template"
                        className="inline-flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-[#13223D] border border-slate-300 dark:border-slate-700 text-[#102A56]/60 dark:text-white/60 text-xs font-semibold rounded-md cursor-not-allowed select-none"
                      >
                        <Linkedin className="w-4 h-4 text-[#1746A2]/60 dark:text-[#55A8F5]/60" />
                        <span>Connect on LinkedIn</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#718096]/60 dark:text-slate-400/60" />
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <p className="text-xs text-[#718096] dark:text-slate-400 leading-relaxed">
                {PROFILE.demoNotice}
              </p>
            </Reveal>

            {/* Right Interactive Contact Form */}
            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#13223D] p-7 sm:p-10 shadow-sm">
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="submitted"
                      initial={shouldReduceMotion ? undefined : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                      transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                      className="py-10 text-center space-y-4"
                    >
                      <div className="w-12 h-12 rounded-full bg-[#F3F7FD] dark:bg-[#0B1426] border border-[#1746A2]/25 dark:border-[#55A8F5]/30 text-[#1746A2] dark:text-[#55A8F5] flex items-center justify-center mx-auto">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                      <h3 className="font-serif text-2xl font-semibold text-[#102A56] dark:text-white">
                        Inquiry Recorded Successfully
                      </h3>
                      <p className="text-sm text-[#4A5568] dark:text-slate-300 max-w-md mx-auto leading-relaxed">
                        Thank you, <strong>{form.name}</strong>. Your message regarding “
                        {form.subject}” has been validated and recorded for demonstration purposes.
                        {PROFILE.email && (
                          <>
                            {' '}
                            You may also reach out directly via{' '}
                            <a
                              href={`mailto:${PROFILE.email}`}
                              className="text-[#1746A2] dark:text-[#55A8F5] font-semibold underline"
                            >
                              {PROFILE.email}
                            </a>
                            .
                          </>
                        )}
                      </p>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="mt-2 px-5 py-2.5 bg-[#1746A2] hover:bg-[#102A56] text-white text-xs font-semibold rounded-md transition-colors cursor-pointer"
                      >
                        Send Another Message
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={shouldReduceMotion ? undefined : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      onSubmit={handleSubmit}
                      noValidate
                      className="space-y-5"
                    >
                      <div>
                        <h2 className="font-serif text-2xl font-semibold text-[#102A56] dark:text-white">
                          Send an Official Inquiry
                        </h2>
                        <p className="text-sm text-[#718096] dark:text-slate-400 mt-1">
                          All fields are required.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="block text-xs font-semibold text-[#102A56] dark:text-slate-200 mb-1.5"
                          >
                            Full Name
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            value={form.name}
                            onChange={(e) => {
                              setForm({ ...form, name: e.target.value });
                              if (errors.name) setErrors({ ...errors, name: undefined });
                            }}
                            aria-invalid={Boolean(errors.name)}
                            placeholder="Dr. Ananya Deshmukh"
                            className={`w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#0B1426] text-[#202B3C] dark:text-slate-100 rounded-md border focus:outline-none focus:ring-2 focus:ring-[#1746A2] ${
                              errors.name
                                ? 'border-red-500'
                                : 'border-slate-300 dark:border-slate-700'
                            }`}
                          />
                          {errors.name && (
                            <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                              {errors.name}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="contact-email"
                            className="block text-xs font-semibold text-[#102A56] dark:text-slate-200 mb-1.5"
                          >
                            Email Address
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            value={form.email}
                            onChange={(e) => {
                              setForm({ ...form, email: e.target.value });
                              if (errors.email) setErrors({ ...errors, email: undefined });
                            }}
                            aria-invalid={Boolean(errors.email)}
                            placeholder="name@institution.edu"
                            className={`w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#0B1426] text-[#202B3C] dark:text-slate-100 rounded-md border focus:outline-none focus:ring-2 focus:ring-[#1746A2] ${
                              errors.email
                                ? 'border-red-500'
                                : 'border-slate-300 dark:border-slate-700'
                            }`}
                          />
                          {errors.email && (
                            <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                              {errors.email}
                            </p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-subject"
                          className="block text-xs font-semibold text-[#102A56] dark:text-slate-200 mb-1.5"
                        >
                          Subject
                        </label>
                        <input
                          id="contact-subject"
                          type="text"
                          value={form.subject}
                          onChange={(e) => {
                            setForm({ ...form, subject: e.target.value });
                            if (errors.subject) setErrors({ ...errors, subject: undefined });
                          }}
                          aria-invalid={Boolean(errors.subject)}
                          placeholder="Keynote Invitation / Research Collaboration"
                          className={`w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#0B1426] text-[#202B3C] dark:text-slate-100 rounded-md border focus:outline-none focus:ring-2 focus:ring-[#1746A2] ${
                            errors.subject
                              ? 'border-red-500'
                              : 'border-slate-300 dark:border-slate-700'
                          }`}
                        />
                        {errors.subject && (
                          <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                            {errors.subject}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="block text-xs font-semibold text-[#102A56] dark:text-slate-200 mb-1.5"
                        >
                          Message
                        </label>
                        <textarea
                          id="contact-message"
                          rows={5}
                          value={form.message}
                          onChange={(e) => {
                            setForm({ ...form, message: e.target.value });
                            if (errors.message) setErrors({ ...errors, message: undefined });
                          }}
                          aria-invalid={Boolean(errors.message)}
                          placeholder="Share details regarding your academic event, research proposal, or institutional partnership..."
                          className={`w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#0B1426] text-[#202B3C] dark:text-slate-100 rounded-md border focus:outline-none focus:ring-2 focus:ring-[#1746A2] ${
                            errors.message
                              ? 'border-red-500'
                              : 'border-slate-300 dark:border-slate-700'
                          }`}
                        />
                        {errors.message && (
                          <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                            {errors.message}
                          </p>
                        )}
                      </div>

                      <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                        <button
                          type="submit"
                          className="inline-flex items-center gap-2 px-6 py-3 bg-[#1746A2] hover:bg-[#102A56] text-white text-sm font-semibold rounded-md shadow-sm transition-colors cursor-pointer"
                        >
                          <Send className="w-4 h-4" />
                          <span>Submit Inquiry</span>
                        </button>
                        {PROFILE.email ? (
                          <a
                            href={`mailto:${PROFILE.email}`}
                            className="text-xs font-semibold text-[#1746A2] dark:text-[#55A8F5] hover:text-[#102A56] dark:hover:text-white"
                          >
                            Or open default email client
                          </a>
                        ) : (
                          <span className="text-xs text-[#718096] dark:text-slate-400">
                            Official institutional inquiry form
                          </span>
                        )}
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
