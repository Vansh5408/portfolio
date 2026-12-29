import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Mail,
  MapPin,
  RotateCcw,
  Send,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData.ts';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe.ts';
import { cn } from '../utils/cn.ts';
import { splitElementText, type SplitTextResult } from '../utils/splitText.ts';
import Magnetic from './Magnetic.tsx';

gsap.registerPlugin(ScrollTrigger);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_NAME_LENGTH = 2;
const MAX_NAME_LENGTH = 80;
const MIN_SUBJECT_LENGTH = 3;
const MAX_SUBJECT_LENGTH = 140;
const MIN_MESSAGE_LENGTH = 15;
const MAX_MESSAGE_LENGTH = 2000;

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormField = keyof FormValues;

interface SubmittedDraft {
  name: string;
  email: string;
  subject: string;
  formattedText: string;
  mailtoHref: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below if Clipboard API is unavailable or blocked
    }
  }

  if (typeof document === 'undefined') return false;
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();

  let copied = false;
  try {
    copied = document.execCommand('copy');
  } catch {
    copied = false;
  }
  document.body.removeChild(textarea);
  return copied;
}

function validateContactForm(values: FormValues): Partial<Record<FormField, string>> {
  const errors: Partial<Record<FormField, string>> = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (!name) {
    errors.name = 'Name is required.';
  } else if (name.length < MIN_NAME_LENGTH) {
    errors.name = `Please enter at least ${MIN_NAME_LENGTH} characters.`;
  } else if (name.length > MAX_NAME_LENGTH) {
    errors.name = `Please keep your name under ${MAX_NAME_LENGTH} characters.`;
  }

  if (!email) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!subject) {
    errors.subject = 'Subject is required.';
  } else if (subject.length < MIN_SUBJECT_LENGTH) {
    errors.subject = `Please enter a subject of at least ${MIN_SUBJECT_LENGTH} characters.`;
  } else if (subject.length > MAX_SUBJECT_LENGTH) {
    errors.subject = `Please keep the subject under ${MAX_SUBJECT_LENGTH} characters.`;
  }

  if (!message) {
    errors.message = 'Message is required.';
  } else if (message.length < MIN_MESSAGE_LENGTH) {
    errors.message = `Please write at least ${MIN_MESSAGE_LENGTH} characters (${
      MIN_MESSAGE_LENGTH - message.length
    } more needed).`;
  } else if (message.length > MAX_MESSAGE_LENGTH) {
    errors.message = `Please keep your message under ${MAX_MESSAGE_LENGTH} characters.`;
  }

  return errors;
}

function openMailClient(href: string) {
  if (typeof document === 'undefined') return;
  const anchor = document.createElement('a');
  anchor.href = href;
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
}

export function Contact() {
  const prefersReducedMotion = useReducedMotionSafe();
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [touched, setTouched] = useState<Partial<Record<FormField, boolean>>>({});
  const [submitAttempted, setSubmitAttempted] = useState<boolean>(false);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [copiedDraft, setCopiedDraft] = useState<boolean>(false);
  const [submittedDraft, setSubmittedDraft] = useState<SubmittedDraft | null>(null);

  const emailTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const draftTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const subjectRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    return () => {
      if (emailTimerRef.current) clearTimeout(emailTimerRef.current);
      if (draftTimerRef.current) clearTimeout(draftTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion) return undefined;

    let split: SplitTextResult | null = null;

    const ctx = gsap.context(() => {
      if (headingRef.current) {
        split = splitElementText(headingRef.current, {
          type: 'lines,words',
          mask: 'lines',
        });

        if (split.words.length > 0) {
          gsap.from(split.words, {
            yPercent: 110,
            opacity: 0,
            duration: 0.72,
            stagger: 0.035,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: headingRef.current,
              start: 'top 86%',
              once: true,
            },
          });
        }
      }

      gsap.from('[data-contact-reveal]', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-contact-grid]',
          start: 'top 85%',
          once: true,
        },
      });
    }, sectionRef);

    return () => {
      split?.revert();
      ctx.revert();
    };
  }, [prefersReducedMotion]);

  const errors = validateContactForm(values);
  const errorCount = Object.keys(errors).length;
  const showError = (field: FormField) =>
    touched[field] ? errors[field] : undefined;

  const handleChange =
    (field: FormField) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const nextValue = event.target.value;
      setValues((prev) => ({ ...prev, [field]: nextValue }));
    };

  const handleBlur = (field: FormField) => () => {
    setValues((prev) => ({ ...prev, [field]: prev[field].trim() }));
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleCopyEmail = async () => {
    const ok = await copyTextToClipboard(PERSONAL_INFO.email);
    if (!ok) return;
    setCopiedEmail(true);
    if (emailTimerRef.current) clearTimeout(emailTimerRef.current);
    emailTimerRef.current = setTimeout(() => setCopiedEmail(false), 2200);
  };

  const handleCopyDraft = async () => {
    if (!submittedDraft) return;
    const ok = await copyTextToClipboard(submittedDraft.formattedText);
    if (!ok) return;
    setCopiedDraft(true);
    if (draftTimerRef.current) clearTimeout(draftTimerRef.current);
    draftTimerRef.current = setTimeout(() => setCopiedDraft(false), 2200);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedValues: FormValues = {
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    };
    setValues(trimmedValues);
    setTouched({ name: true, email: true, subject: true, message: true });

    const validationErrors = validateContactForm(trimmedValues);
    if (Object.keys(validationErrors).length > 0) {
      setSubmitAttempted(true);
      if (validationErrors.name) {
        nameRef.current?.focus();
      } else if (validationErrors.email) {
        emailRef.current?.focus();
      } else if (validationErrors.subject) {
        subjectRef.current?.focus();
      } else if (validationErrors.message) {
        messageRef.current?.focus();
      }
      return;
    }

    setSubmitAttempted(false);

    const { name, email, subject, message } = trimmedValues;

    const formattedBody = [
      'Hi Vansh,',
      '',
      message,
      '',
      '---',
      `From: ${name}`,
      `Reply-To: ${email}`,
    ].join('\n');

    const mailtoHref = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(formattedBody)}`;

    const formattedText = [
      `To: ${PERSONAL_INFO.email}`,
      `Subject: ${subject}`,
      '',
      formattedBody,
    ].join('\n');

    setSubmittedDraft({
      name,
      email,
      subject,
      formattedText,
      mailtoHref,
    });
    setCopiedDraft(false);

    openMailClient(mailtoHref);
  };

  const handleComposeAnother = () => {
    setSubmittedDraft(null);
    setValues(INITIAL_VALUES);
    setTouched({});
    setSubmitAttempted(false);
    setCopiedDraft(false);
  };

  const inputBaseClass =
    'mt-2 w-full rounded-xl border bg-surface/80 dark:bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-ink-dim transition-colors focus:outline-none focus:ring-2 focus:ring-accent/40';

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-20 overflow-hidden py-24 md:py-32"
    >
      {/* Subtle Ambient Cobalt Gradient Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-8 left-1/2 h-[340px] w-[620px] -translate-x-1/2 rounded-full bg-accent/[0.06] blur-[110px] dark:bg-accent/[0.08]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Monumental Finale Header */}
        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] tracking-[0.2em] text-ink-secondary uppercase">
            <span className="inline-flex items-center gap-2 text-accent-glow">
              <Mail className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              06 // CONTACT &amp; COLLABORATION
            </span>
            <span className="text-ink-dim">{PERSONAL_INFO.location}</span>
          </div>

          <h2
            ref={headingRef}
            id="contact-heading"
            aria-label="Have an idea? Let's build it."
            className="display-section shadow-inflect-text max-w-4xl text-3xl text-ink uppercase sm:text-5xl lg:text-6xl"
          >
            HAVE AN IDEA? LET&apos;S BUILD IT.
          </h2>

          <p className="max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base">
            Have an interesting engineering challenge, Software Engineer opportunity, or
            collaboration in mind? Let&apos;s connect.
          </p>
        </div>

        <div
          data-contact-grid
          className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10"
        >
          {/* Left Column: Magnetic Direct Email + Social Cards */}
          <div className="space-y-4 lg:col-span-5">
            <div
              data-contact-reveal
              data-shadow-inflect
              className="elevated-card rounded-2xl p-5 sm:p-6"
            >
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-surface text-accent-glow">
                  <Mail className="h-4.5 w-4.5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[11px] tracking-wider text-ink-dim uppercase">
                    Direct Email
                  </p>
                  <a
                    href={PERSONAL_INFO.socials.email}
                    className="mt-0.5 block break-all text-sm font-medium text-ink transition-colors hover:text-accent-glow"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <span className="sr-only" role="status" aria-live="polite">
                  {copiedEmail
                    ? `Email address ${PERSONAL_INFO.email} copied to clipboard.`
                    : ''}
                </span>
                <Magnetic strength={0.22}>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    data-cursor="copy"
                    className={cn(
                      'inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border px-3.5 py-2 font-mono text-xs font-medium transition-colors',
                      copiedEmail
                        ? 'border-emerald-600/40 bg-emerald-500/12 text-emerald-700 dark:border-emerald-500/45 dark:bg-emerald-500/12 dark:text-emerald-300'
                        : 'border-border-subtle bg-surface text-ink hover:border-border-hover'
                    )}
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-accent-glow" aria-hidden="true" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </Magnetic>

                <a
                  href={PERSONAL_INFO.socials.email}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-border-subtle bg-surface px-3.5 py-2 font-mono text-xs font-medium text-ink-secondary transition-colors hover:border-border-hover hover:text-ink"
                >
                  <span>Open Mail App</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <a
              data-contact-reveal
              data-shadow-inflect
              href={PERSONAL_INFO.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="elevated-card group flex items-center justify-between gap-4 rounded-2xl p-5"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-surface text-ink-secondary transition-colors group-hover:text-accent-glow">
                  <GitHubIcon className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] tracking-wider text-ink-dim uppercase">
                    GitHub
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-ink">
                    github.com/Vansh5408
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-ink-dim transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                aria-hidden="true"
              />
            </a>

            <a
              data-contact-reveal
              data-shadow-inflect
              href={PERSONAL_INFO.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="elevated-card group flex items-center justify-between gap-4 rounded-2xl p-5"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-surface text-ink-secondary transition-colors group-hover:text-accent-glow">
                  <LinkedInIcon className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] tracking-wider text-ink-dim uppercase">
                    LinkedIn
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-ink">
                    in/vansh-jindal-b7705b28b
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-ink-dim transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                aria-hidden="true"
              />
            </a>

            <a
              data-contact-reveal
              data-shadow-inflect
              href={PERSONAL_INFO.socials.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="elevated-card group flex items-center justify-between gap-4 rounded-2xl p-5"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-surface text-ink-secondary transition-colors group-hover:text-accent-glow">
                  <Code2 className="h-4.5 w-4.5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-[11px] tracking-wider text-ink-dim uppercase">
                    LeetCode
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-ink">
                    leetcode.com/u/vansh1450
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-ink-dim transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                aria-hidden="true"
              />
            </a>

            <div
              data-contact-reveal
              data-shadow-inflect
              className="surface-panel rounded-2xl p-5"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-elevated text-accent-glow">
                  <MapPin className="h-4.5 w-4.5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-[11px] tracking-wider text-ink-dim uppercase">
                    Location
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-ink">
                    {PERSONAL_INFO.location}
                  </p>
                  <p className="mt-0.5 text-xs text-ink-secondary">
                    Open to Software Engineer &amp; Full-Stack internships / roles
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Static Mailto Composer */}
          <div className="lg:col-span-7">
            <div
              data-contact-reveal
              data-shadow-inflect
              className="elevated-card rounded-2xl p-6 sm:p-8"
            >
              {submittedDraft ? (
                <div aria-live="polite" className="space-y-5">
                  <div className="flex items-start gap-3 rounded-xl border border-emerald-600/35 bg-emerald-500/10 p-4 dark:border-emerald-500/35">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-sm font-semibold text-ink sm:text-base">
                        Ready in your email client
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                        Since this portfolio runs statically without a backend server, we
                        opened a prefilled draft to{' '}
                        <span className="font-mono text-xs text-ink">
                          {PERSONAL_INFO.email}
                        </span>
                        . You can also copy your formatted message below.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-border-subtle bg-surface p-4">
                    <p className="font-mono text-[11px] tracking-wider text-ink-secondary uppercase">
                      Formatted Email Draft
                    </p>
                    <pre className="mt-2 max-h-60 overflow-auto font-mono text-xs leading-relaxed break-words whitespace-pre-wrap text-ink-secondary">
                      {submittedDraft.formattedText}
                    </pre>
                  </div>

                  <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                    <span className="sr-only" role="status" aria-live="polite">
                      {copiedDraft
                        ? 'Formatted email draft copied to clipboard.'
                        : ''}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      data-cursor="copy"
                      className={cn(
                        'inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors sm:w-auto',
                        copiedDraft
                          ? 'border border-emerald-600/40 bg-emerald-500/15 text-emerald-700 dark:border-emerald-500/45 dark:text-emerald-300'
                          : 'bg-accent text-[#f8f9ff] hover:bg-accent-glow'
                      )}
                    >
                      {copiedDraft ? (
                        <>
                          <Check className="h-4 w-4" aria-hidden="true" />
                          <span>Copied Formatted Message!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Copy Formatted Message</span>
                        </>
                      )}
                    </button>

                    <a
                      href={submittedDraft.mailtoHref}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border-subtle bg-surface px-4 py-2.5 text-sm font-medium text-ink-secondary transition-colors hover:border-border-hover hover:text-ink sm:w-auto"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open Email Draft</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleComposeAnother}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-medium text-ink-secondary transition-colors hover:text-ink sm:w-auto"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Edit / New Message</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div aria-live="polite" aria-atomic="true">
                    {submitAttempted && errorCount > 0 && (
                      <p
                        role="status"
                        className="flex items-center gap-2 rounded-xl border border-red-500/35 bg-red-500/10 px-4 py-2.5 text-xs font-medium text-red-600 dark:text-red-400"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>
                          Please fix {errorCount} form{' '}
                          {errorCount === 1 ? 'error' : 'errors'} before composing draft.
                        </span>
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-xs font-medium text-ink uppercase"
                      >
                        Name
                      </label>
                      <input
                        ref={nameRef}
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        maxLength={MAX_NAME_LENGTH}
                        placeholder="Your name"
                        value={values.name}
                        onChange={handleChange('name')}
                        onBlur={handleBlur('name')}
                        aria-invalid={Boolean(showError('name'))}
                        aria-describedby={
                          showError('name') ? 'contact-name-error' : undefined
                        }
                        className={cn(
                          inputBaseClass,
                          showError('name')
                            ? 'border-red-500/75 focus:border-red-500 focus:ring-red-500/30'
                            : 'border-border-subtle hover:border-border-hover focus:border-accent'
                        )}
                      />
                      {showError('name') && (
                        <p
                          id="contact-name-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{showError('name')}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-xs font-medium text-ink uppercase"
                      >
                        Email
                      </label>
                      <input
                        ref={emailRef}
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        maxLength={160}
                        placeholder="you@example.com"
                        value={values.email}
                        onChange={handleChange('email')}
                        onBlur={handleBlur('email')}
                        aria-invalid={Boolean(showError('email'))}
                        aria-describedby={
                          showError('email') ? 'contact-email-error' : undefined
                        }
                        className={cn(
                          inputBaseClass,
                          showError('email')
                            ? 'border-red-500/75 focus:border-red-500 focus:ring-red-500/30'
                            : 'border-border-subtle hover:border-border-hover focus:border-accent'
                        )}
                      />
                      {showError('email') && (
                        <p
                          id="contact-email-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{showError('email')}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block font-mono text-xs font-medium text-ink uppercase"
                    >
                      Subject
                    </label>
                    <input
                      ref={subjectRef}
                      id="contact-subject"
                      name="subject"
                      type="text"
                      maxLength={MAX_SUBJECT_LENGTH}
                      placeholder="Role opportunity, project collaboration, or inquiry"
                      value={values.subject}
                      onChange={handleChange('subject')}
                      onBlur={handleBlur('subject')}
                      aria-invalid={Boolean(showError('subject'))}
                      aria-describedby={
                        showError('subject') ? 'contact-subject-error' : undefined
                      }
                      className={cn(
                        inputBaseClass,
                        showError('subject')
                          ? 'border-red-500/75 focus:border-red-500 focus:ring-red-500/30'
                          : 'border-border-subtle hover:border-border-hover focus:border-accent'
                      )}
                    />
                    {showError('subject') && (
                      <p
                        id="contact-subject-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{showError('subject')}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="contact-message"
                        className="block font-mono text-xs font-medium text-ink uppercase"
                      >
                        Message
                      </label>
                      <span className="font-mono text-[11px] text-ink-secondary">
                        {values.message.trim().length}/{MIN_MESSAGE_LENGTH}+ chars
                      </span>
                    </div>
                    <textarea
                      ref={messageRef}
                      id="contact-message"
                      name="message"
                      rows={5}
                      maxLength={MAX_MESSAGE_LENGTH}
                      placeholder="Share a bit about the role, project scope, or how we can build together..."
                      value={values.message}
                      onChange={handleChange('message')}
                      onBlur={handleBlur('message')}
                      aria-invalid={Boolean(showError('message'))}
                      aria-describedby={
                        showError('message') ? 'contact-message-error' : undefined
                      }
                      className={cn(
                        inputBaseClass,
                        'resize-y',
                        showError('message')
                          ? 'border-red-500/75 focus:border-red-500 focus:ring-red-500/30'
                          : 'border-border-subtle hover:border-border-hover focus:border-accent'
                      )}
                    />
                    {showError('message') && (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{showError('message')}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col-reverse gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-ink-secondary">
                      Opens a prefilled draft in your email client (no backend form server).
                    </p>

                    <Magnetic strength={0.22} className="w-full sm:w-auto">
                      <button
                        type="submit"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-[#f8f9ff] shadow-sm transition-colors hover:bg-accent-glow focus-visible:ring-2 focus-visible:ring-accent sm:w-auto"
                      >
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>Compose Email Draft</span>
                      </button>
                    </Magnetic>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
