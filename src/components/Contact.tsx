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
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  RotateCcw,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData.ts';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe.ts';
import { cn } from '../utils/cn.ts';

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

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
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
    if (prefersReducedMotion || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('[data-contact-fade]', {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const errors = validateContactForm(values);
  const errorCount = Object.keys(errors).length;
  const showError = (field: FormField) => (touched[field] ? errors[field] : undefined);

  const handleChange =
    (field: FormField) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((prev) => ({ ...prev, [field]: event.target.value }));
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
      if (validationErrors.name) nameRef.current?.focus();
      else if (validationErrors.email) emailRef.current?.focus();
      else if (validationErrors.subject) subjectRef.current?.focus();
      else if (validationErrors.message) messageRef.current?.focus();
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

  const inputClass =
    'mt-1.5 w-full rounded-none border-0 border-b bg-transparent px-0 py-2.5 text-[15px] text-anchor-ink placeholder:text-anchor-muted/65 transition-colors focus:outline-none focus:ring-0';

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-labelledby="contact-heading"
      className="section-band scroll-mt-16 bg-anchor text-anchor-ink"
    >
      <div className="editorial-container">
        {/* Heading */}
        <div data-contact-fade className="border-b border-anchor-rule pb-12">
          <p className="kicker-anchor">06 — Correspondence</p>
          <h2
            id="contact-heading"
            className="display-section-serif mt-4 max-w-4xl text-[clamp(2.75rem,6vw,5.25rem)] text-anchor-ink"
          >
            Let&apos;s build something{' '}
            <em className="italic text-accent-on-anchor">worth keeping.</em>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-14 pt-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Direct Channels */}
          <div data-contact-fade className="space-y-8 lg:col-span-5">
            <div>
              <p className="kicker-anchor mb-3">Direct Email</p>
              <a
                href={PERSONAL_INFO.socials.email}
                className="block break-all font-display text-[clamp(1.6rem,2.6vw,2.2rem)] leading-tight text-anchor-ink transition-colors hover:text-accent-on-anchor"
              >
                {PERSONAL_INFO.email}
              </a>

              <div className="mt-4 flex flex-wrap items-center gap-5 font-mono text-[11.5px]">
                <span className="sr-only" role="status" aria-live="polite">
                  {copiedEmail ? `Email ${PERSONAL_INFO.email} copied to clipboard.` : ''}
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={cn(
                    'editorial-link editorial-link-anchor',
                    copiedEmail ? 'text-accent-on-anchor' : 'text-anchor-secondary'
                  )}
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Address copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy address</span>
                    </>
                  )}
                </button>

                <a
                  href={PERSONAL_INFO.socials.email}
                  className="inline-flex items-center gap-1 text-anchor-secondary transition-colors hover:text-anchor-ink"
                >
                  <span>Open mail client</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <dl className="divide-y divide-anchor-rule border-y border-anchor-rule text-sm">
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="font-mono text-[11px] tracking-[0.08em] text-anchor-muted uppercase">
                  GitHub
                </dt>
                <dd>
                  <a
                    href={PERSONAL_INFO.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-anchor-ink transition-colors hover:text-accent-on-anchor"
                  >
                    <span>Vansh5408</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="font-mono text-[11px] tracking-[0.08em] text-anchor-muted uppercase">
                  LinkedIn
                </dt>
                <dd>
                  <a
                    href={PERSONAL_INFO.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-anchor-ink transition-colors hover:text-accent-on-anchor"
                  >
                    <span>vansh-jindal-b7705b28b</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="font-mono text-[11px] tracking-[0.08em] text-anchor-muted uppercase">
                  LeetCode
                </dt>
                <dd>
                  <a
                    href={PERSONAL_INFO.socials.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-anchor-ink transition-colors hover:text-accent-on-anchor"
                  >
                    <span>vansh1450</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="font-mono text-[11px] tracking-[0.08em] text-anchor-muted uppercase">
                  Availability
                </dt>
                <dd className="text-right text-anchor-secondary">
                  SDE &amp; Full-Stack internships / roles
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Minimal Editorial Letter Composer */}
          <div data-contact-fade className="lg:col-span-7">
            {submittedDraft ? (
              <div aria-live="polite" className="space-y-6 border-t border-anchor-rule pt-6">
                <div>
                  <p className="kicker-anchor text-accent-on-anchor">Draft Prepared</p>
                  <h3 className="mt-2 font-display text-3xl text-anchor-ink">
                    Ready in your email client.
                  </h3>
                  <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-anchor-secondary">
                    Because this portfolio runs statically with no backend form server, a
                    prefilled message to{' '}
                    <span className="font-mono text-xs text-anchor-ink">
                      {PERSONAL_INFO.email}
                    </span>{' '}
                    has been prepared below.
                  </p>
                </div>

                <pre className="max-h-60 overflow-auto border-y border-anchor-rule py-4 font-mono text-xs leading-relaxed break-words whitespace-pre-wrap text-anchor-secondary">
                  {submittedDraft.formattedText}
                </pre>

                <div className="flex flex-wrap items-center gap-5">
                  <span className="sr-only" role="status" aria-live="polite">
                    {copiedDraft ? 'Formatted email draft copied to clipboard.' : ''}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="inline-flex items-center gap-2 rounded-[2px] bg-anchor-ink px-5 py-2.5 text-sm font-medium text-anchor transition-colors hover:bg-accent-on-anchor hover:text-[#141210]"
                  >
                    {copiedDraft ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>Draft copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy formatted message</span>
                      </>
                    )}
                  </button>

                  <a
                    href={submittedDraft.mailtoHref}
                    className="editorial-link editorial-link-anchor text-sm text-anchor-secondary"
                  >
                    <span>Open mail app</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={handleComposeAnother}
                    className="inline-flex items-center gap-1.5 text-xs text-anchor-muted transition-colors hover:text-anchor-ink"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Write another</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-7">
                <div aria-live="polite" aria-atomic="true">
                  {submitAttempted && errorCount > 0 && (
                    <p
                      role="status"
                      className="flex items-center gap-2 border-l-2 border-accent-on-anchor pl-3 font-mono text-xs text-accent-on-anchor"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>
                        Please resolve {errorCount}{' '}
                        {errorCount === 1 ? 'field' : 'fields'} before composing your draft.
                      </span>
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="kicker-anchor block">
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
                      aria-describedby={showError('name') ? 'contact-name-error' : undefined}
                      className={cn(
                        inputClass,
                        showError('name')
                          ? 'border-accent-on-anchor'
                          : 'border-anchor-rule focus:border-anchor-ink'
                      )}
                    />
                    {showError('name') && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-1.5 text-xs text-accent-on-anchor"
                      >
                        {showError('name')}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="kicker-anchor block">
                      Email
                    </label>
                    <input
                      ref={emailRef}
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      maxLength={160}
                      placeholder="you@company.com"
                      value={values.email}
                      onChange={handleChange('email')}
                      onBlur={handleBlur('email')}
                      aria-invalid={Boolean(showError('email'))}
                      aria-describedby={
                        showError('email') ? 'contact-email-error' : undefined
                      }
                      className={cn(
                        inputClass,
                        showError('email')
                          ? 'border-accent-on-anchor'
                          : 'border-anchor-rule focus:border-anchor-ink'
                      )}
                    />
                    {showError('email') && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1.5 text-xs text-accent-on-anchor"
                      >
                        {showError('email')}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="kicker-anchor block">
                    Subject
                  </label>
                  <input
                    ref={subjectRef}
                    id="contact-subject"
                    name="subject"
                    type="text"
                    maxLength={MAX_SUBJECT_LENGTH}
                    placeholder="Role opportunity, collaboration, or engineering question"
                    value={values.subject}
                    onChange={handleChange('subject')}
                    onBlur={handleBlur('subject')}
                    aria-invalid={Boolean(showError('subject'))}
                    aria-describedby={
                      showError('subject') ? 'contact-subject-error' : undefined
                    }
                    className={cn(
                      inputClass,
                      showError('subject')
                        ? 'border-accent-on-anchor'
                        : 'border-anchor-rule focus:border-anchor-ink'
                    )}
                  />
                  {showError('subject') && (
                    <p
                      id="contact-subject-error"
                      role="alert"
                      className="mt-1.5 text-xs text-accent-on-anchor"
                    >
                      {showError('subject')}
                    </p>
                  )}
                </div>

                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <label htmlFor="contact-message" className="kicker-anchor block">
                      Message
                    </label>
                    <span className="font-mono text-[10.5px] tabular-nums text-anchor-muted">
                      {values.message.trim().length} / {MIN_MESSAGE_LENGTH}+ chars
                    </span>
                  </div>
                  <textarea
                    ref={messageRef}
                    id="contact-message"
                    name="message"
                    rows={4}
                    maxLength={MAX_MESSAGE_LENGTH}
                    placeholder="Tell me briefly about the team, role, or project scope..."
                    value={values.message}
                    onChange={handleChange('message')}
                    onBlur={handleBlur('message')}
                    aria-invalid={Boolean(showError('message'))}
                    aria-describedby={
                      showError('message') ? 'contact-message-error' : undefined
                    }
                    className={cn(
                      inputClass,
                      'resize-y',
                      showError('message')
                        ? 'border-accent-on-anchor'
                        : 'border-anchor-rule focus:border-anchor-ink'
                    )}
                  />
                  {showError('message') && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1.5 text-xs text-accent-on-anchor"
                    >
                      {showError('message')}
                    </p>
                  )}
                </div>

                <div className="flex flex-col-reverse gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-anchor-muted">
                    Opens a prefilled draft in your email client (static site, no server storage).
                  </p>

                  <button
                    type="submit"
                    className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-[2px] bg-anchor-ink px-6 py-3 text-sm font-medium text-anchor transition-colors hover:bg-accent-on-anchor hover:text-[#141210]"
                  >
                    <span>Prepare email draft</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
