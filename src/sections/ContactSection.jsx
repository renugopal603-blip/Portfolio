import { useState } from 'react';
import { useForm } from 'react-hook-form';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../components/SocialIcons';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';
import { PERSONAL_INFO, SITE_CONFIG } from '../data/portfolioData';
import { buildMailtoUrl, openEmailClient } from '../utils/helpers';

export function ContactSection() {
  const [status, setStatus] = useState({ type: null, message: '' });
  const [copiedEmail, setCopiedEmail] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: 'onTouched',
    defaultValues: {
      fullName: '',
      email: '',
      subject: '',
      message: '',
    },
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const web3formsKey = (
    import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ||
    SITE_CONFIG.web3formsAccessKey ||
    ''
  ).trim();
  const hasDirectEmailIntegration = Boolean(web3formsKey || SITE_CONFIG.contactEndpoint);

  const onSubmit = async (values) => {
    setStatus({ type: null, message: '' });

    if (web3formsKey) {
      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: web3formsKey,
            name: values.fullName.trim(),
            email: values.email.trim(),
            subject: values.subject.trim(),
            message: values.message.trim(),
            from_name: `${PERSONAL_INFO.name} Portfolio`,
            replyto: values.email.trim(),
          }),
        });

        const result = await response.json().catch(() => ({}));
        if (!response.ok || !result.success) {
          throw new Error(result.message || 'Web3Forms submission failed');
        }

        setStatus({
          type: 'success',
          message:
            'Your message has been sent directly to my inbox. Thank you for reaching out!',
        });
        reset();
      } catch (err) {
        setStatus({
          type: 'error',
          message:
            err?.message && err.message !== 'Web3Forms submission failed'
              ? `${err.message}. You can also email ${PERSONAL_INFO.email} directly.`
              : `Could not deliver your message right now. Please email ${PERSONAL_INFO.email} directly.`,
        });
      }
      return;
    }

    if (SITE_CONFIG.contactEndpoint) {
      try {
        const response = await fetch(SITE_CONFIG.contactEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(values),
        });

        if (!response.ok) {
          throw new Error('Request failed');
        }

        setStatus({
          type: 'success',
          message: 'Your message has been delivered successfully. Thank you for reaching out.',
        });
        reset();
      } catch {
        setStatus({
          type: 'error',
          message: `Could not send through the form endpoint. Please email ${PERSONAL_INFO.email} directly.`,
        });
      }
      return;
    }

    // Honest email-client fallback when no backend email integration is configured
    const mailtoUrl = buildMailtoUrl({
      toEmail: PERSONAL_INFO.email,
      ...values,
    });
    openEmailClient(mailtoUrl);

    setStatus({
      type: 'info',
      message: `Your default email application has been opened with a pre-filled draft to ${PERSONAL_INFO.email}. Please send the draft there to complete your message.`,
    });
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 bg-[#0F172A]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Contact"
          title="Get In Touch"
          description="Open to full-stack developer opportunities, software engineering roles, and technical discussions."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Information Column */}
          <Reveal className="lg:col-span-5 space-y-4">
            <div className="glass-panel rounded-2xl p-6 sm:p-7 space-y-5">
              <h3 className="text-lg font-bold text-[#F8FAFC]">
                Direct Contact Information
              </h3>

              <div className="space-y-4">
                {/* Email */}
                <div className="flex items-start justify-between gap-3 rounded-xl border border-slate-800 bg-[#0F172A]/75 p-4">
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1E293B] text-[#38BDF8]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium uppercase tracking-wider text-[#94A3B8]">
                        Email Address
                      </p>
                      <a
                        href={`mailto:${PERSONAL_INFO.email}`}
                        className="mt-0.5 block truncate text-sm font-semibold text-[#F8FAFC] hover:text-[#38BDF8] transition-colors"
                      >
                        {PERSONAL_INFO.email}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-[#1E293B] text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#38BDF8]/50 transition-colors cursor-pointer"
                  >
                    {copiedEmail ? (
                      <Check className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>

                {/* Phone */}
                <a
                  href={`tel:+91${PERSONAL_INFO.phone}`}
                  className="flex items-start gap-3 rounded-xl border border-slate-800 bg-[#0F172A]/75 p-4 hover:border-[#38BDF8]/40 transition-colors"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1E293B] text-[#38BDF8]">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-[#94A3B8]">
                      Phone Number
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#F8FAFC]">
                      {PERSONAL_INFO.phone}
                    </p>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-start gap-3 rounded-xl border border-slate-800 bg-[#0F172A]/75 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1E293B] text-[#D4AF77]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-[#94A3B8]">
                      Location
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#F8FAFC]">
                      {PERSONAL_INFO.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Profiles */}
              <div className="pt-4 border-t border-slate-800 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                  Professional Profiles
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between rounded-xl border border-slate-700/80 bg-[#1E293B]/65 px-4 py-3 text-sm font-medium text-[#F8FAFC] hover:border-[#38BDF8]/50 hover:text-[#38BDF8] transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      <LinkedInIcon className="h-4 w-4 text-[#38BDF8]" />
                      <span>LinkedIn</span>
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#94A3B8]" aria-hidden="true" />
                  </a>

                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between rounded-xl border border-slate-700/80 bg-[#1E293B]/65 px-4 py-3 text-sm font-medium text-[#F8FAFC] hover:border-[#38BDF8]/50 hover:text-[#38BDF8] transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      <GitHubIcon className="h-4 w-4 text-[#38BDF8]" />
                      <span>GitHub</span>
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#94A3B8]" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Contact Form Column */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              noValidate
              onSubmit={handleSubmit(onSubmit)}
              className="glass-panel rounded-2xl p-6 sm:p-8 space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-4 border-b border-slate-800">
                <h3 className="text-lg font-bold text-[#F8FAFC]">
                  Send a Message
                </h3>
                {!hasDirectEmailIntegration ? (
                  <span className="text-xs text-[#94A3B8]">
                    Composes via your email client
                  </span>
                ) : (
                  <span className="text-xs text-[#38BDF8]">
                    Direct inbox delivery enabled
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="contact-fullName"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8] mb-2"
                  >
                    Full Name <span className="text-[#D4AF77]">*</span>
                  </label>
                  <input
                    id="contact-fullName"
                    type="text"
                    autoComplete="name"
                    placeholder="e.g. Recruiter or Hiring Manager"
                    aria-invalid={errors.fullName ? 'true' : 'false'}
                    {...register('fullName', {
                      required: 'Full name is required.',
                      minLength: {
                        value: 2,
                        message: 'Please enter at least 2 characters.',
                      },
                    })}
                    className="w-full rounded-xl border border-slate-700 bg-[#0F172A]/90 px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-slate-500 focus:border-[#38BDF8] focus:outline-none transition-colors"
                  />
                  {errors.fullName ? (
                    <p role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.fullName.message}
                    </p>
                  ) : null}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8] mb-2"
                  >
                    Email Address <span className="text-[#D4AF77]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    placeholder="name@company.com"
                    aria-invalid={errors.email ? 'true' : 'false'}
                    {...register('email', {
                      required: 'Email address is required.',
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: 'Please enter a valid email address.',
                      },
                    })}
                    className="w-full rounded-xl border border-slate-700 bg-[#0F172A]/90 px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-slate-500 focus:border-[#38BDF8] focus:outline-none transition-colors"
                  />
                  {errors.email ? (
                    <p role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.email.message}
                    </p>
                  ) : null}
                </div>
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8] mb-2"
                >
                  Subject <span className="text-[#D4AF77]">*</span>
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  placeholder="Full-Stack Developer Opportunity / Interview Inquiry"
                  aria-invalid={errors.subject ? 'true' : 'false'}
                  {...register('subject', {
                    required: 'Subject is required.',
                    minLength: {
                      value: 3,
                      message: 'Subject must be at least 3 characters.',
                    },
                  })}
                  className="w-full rounded-xl border border-slate-700 bg-[#0F172A]/90 px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-slate-500 focus:border-[#38BDF8] focus:outline-none transition-colors"
                />
                {errors.subject ? (
                  <p role="alert" className="mt-1.5 text-xs text-rose-400">
                    {errors.subject.message}
                  </p>
                ) : null}
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8] mb-2"
                >
                  Message <span className="text-[#D4AF77]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  placeholder="Share role details, interview availability, or project inquiry..."
                  aria-invalid={errors.message ? 'true' : 'false'}
                  {...register('message', {
                    required: 'Message is required.',
                    minLength: {
                      value: 10,
                      message: 'Please provide at least 10 characters.',
                    },
                  })}
                  className="w-full resize-y rounded-xl border border-slate-700 bg-[#0F172A]/90 px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-slate-500 focus:border-[#38BDF8] focus:outline-none transition-colors"
                />
                {errors.message ? (
                  <p role="alert" className="mt-1.5 text-xs text-rose-400">
                    {errors.message.message}
                  </p>
                ) : null}
              </div>

              {/* Status Banner (Honest Feedback) */}
              {status.type ? (
                <div
                  role="status"
                  className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
                    status.type === 'success'
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                      : status.type === 'error'
                        ? 'border-rose-500/40 bg-rose-500/10 text-rose-200'
                        : 'border-[#38BDF8]/40 bg-[#38BDF8]/10 text-[#F8FAFC]'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="h-5 w-5 text-[#38BDF8] shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  <p className="leading-relaxed">{status.message}</p>
                </div>
              ) : null}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#38BDF8] px-6 py-3 text-sm font-semibold text-[#0F172A] hover:bg-[#7DD3FC] disabled:opacity-60 transition-colors shadow-lg shadow-[#38BDF8]/15 cursor-pointer"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{isSubmitting ? 'Processing...' : 'Send Message'}</span>
                </button>

                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="text-xs sm:text-sm text-[#94A3B8] hover:text-[#38BDF8] transition-colors"
                >
                  Or email directly: {PERSONAL_INFO.email}
                </a>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
