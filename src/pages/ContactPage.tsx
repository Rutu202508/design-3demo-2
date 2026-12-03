import React, { useState } from 'react';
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
import { Reveal } from '../components/MotionPrimitives';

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

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div>
      <PageHeader
        kicker="Academic & Institutional Correspondence"
        title="Contact Office"
        subtitle="Connect regarding academic collaborations, keynote invitations, industry-academia partnerships, or research mentorship."
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Direct Contact Channels */}
            <Reveal className="lg:col-span-5 space-y-6">
              <div className="rounded-xl border border-slate-200 bg-[#F3F7FD] p-7 space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1746A2] mb-2">
                    Institution Details
                  </p>
                  <h2 className="font-serif text-2xl font-semibold text-[#102A56]">
                    {PROFILE.name}
                  </h2>
                  <p className="text-sm font-medium text-[#202B3C] mt-1">
                    {PROFILE.designation}
                  </p>
                  <div className="mt-3 flex items-start gap-2.5 text-sm text-[#4A5568]">
                    <Building2 className="w-4 h-4 text-[#1746A2] shrink-0 mt-1" />
                    <span>{PROFILE.officeAddress}</span>
                  </div>
                </div>

                <div className="pt-5 border-t border-slate-200/90 space-y-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#718096] mb-2">
                      Direct Email
                    </p>
                    <div className="flex flex-wrap items-center gap-2.5">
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
                        className="inline-flex items-center gap-1.5 px-3 py-2.5 bg-white border border-slate-300 hover:border-[#1746A2] text-xs font-semibold text-[#102A56] rounded-md transition-colors cursor-pointer"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#1746A2]" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-[#718096]" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#718096] mb-2">
                      Professional Network
                    </p>
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-300 hover:border-[#1746A2] text-[#102A56] text-xs font-semibold rounded-md transition-colors"
                    >
                      <Linkedin className="w-4 h-4 text-[#1746A2]" />
                      <span>Connect on LinkedIn</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#718096]" />
                    </a>
                  </div>
                </div>
              </div>

              <p className="text-xs text-[#718096] leading-relaxed">
                {PROFILE.demoNotice}
              </p>
            </Reveal>

            {/* Right Interactive Contact Form */}
            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="rounded-xl border border-slate-200 bg-white p-7 sm:p-10 shadow-sm">
                {submitted ? (
                  <div className="py-10 text-center space-y-4">
                    <div className="w-12 h-12 rounded-full bg-[#F3F7FD] border border-[#1746A2]/25 text-[#1746A2] flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h3 className="font-serif text-2xl font-semibold text-[#102A56]">
                      Inquiry Recorded Successfully
                    </h3>
                    <p className="text-sm text-[#4A5568] max-w-md mx-auto leading-relaxed">
                      Thank you, <strong>{form.name}</strong>. Your message regarding “
                      {form.subject}” has been validated for demonstration purposes. You may also reach out directly via{' '}
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="text-[#1746A2] font-semibold underline"
                      >
                        {PROFILE.email}
                      </a>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-2 px-5 py-2.5 bg-[#1746A2] hover:bg-[#102A56] text-white text-xs font-semibold rounded-md transition-colors cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div>
                      <h2 className="font-serif text-2xl font-semibold text-[#102A56]">
                        Send an Official Inquiry
                      </h2>
                      <p className="text-sm text-[#718096] mt-1">
                        All fields are required.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold text-[#102A56] mb-1.5"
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
                          className={`w-full px-3.5 py-2.5 text-sm rounded-md border focus:outline-none focus:ring-2 focus:ring-[#1746A2] ${
                            errors.name ? 'border-red-500' : 'border-slate-300'
                          }`}
                        />
                        {errors.name && (
                          <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold text-[#102A56] mb-1.5"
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
                          className={`w-full px-3.5 py-2.5 text-sm rounded-md border focus:outline-none focus:ring-2 focus:ring-[#1746A2] ${
                            errors.email ? 'border-red-500' : 'border-slate-300'
                          }`}
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-xs font-semibold text-[#102A56] mb-1.5"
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
                        className={`w-full px-3.5 py-2.5 text-sm rounded-md border focus:outline-none focus:ring-2 focus:ring-[#1746A2] ${
                          errors.subject ? 'border-red-500' : 'border-slate-300'
                        }`}
                      />
                      {errors.subject && (
                        <p className="mt-1 text-xs text-red-600">{errors.subject}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-[#102A56] mb-1.5"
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
                        className={`w-full px-3.5 py-2.5 text-sm rounded-md border focus:outline-none focus:ring-2 focus:ring-[#1746A2] ${
                          errors.message ? 'border-red-500' : 'border-slate-300'
                        }`}
                      />
                      {errors.message && (
                        <p className="mt-1 text-xs text-red-600">{errors.message}</p>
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
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="text-xs font-semibold text-[#1746A2] hover:text-[#102A56]"
                      >
                        Or open default email client
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
