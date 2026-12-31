import { FormEvent, useState } from 'react';
import {
  Briefcase,
  CheckCircle2,
  Code2,
  Inbox,
  Mail,
  MapPin,
  Phone,
  Send,
  Trash2,
} from 'lucide-react';
import { ActiveSession, ContactInquiry, PortfolioData } from '../types/portfolio';
import { deleteInquiry, loadInquiries, saveInquiry } from '../lib/storage';

interface ContactPageProps {
  data: PortfolioData;
  session: ActiveSession | null;
}

export function ContactPage({ data, session }: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [inquiries, setInquiries] = useState<ContactInquiry[]>(() => loadInquiries());

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    if (!trimmedName || !emailValid || !trimmedSubject || !trimmedMessage) {
      setSuccess(false);
      setError('Please fill in all fields with a valid email address before sending.');
      return;
    }

    const recorded = saveInquiry({
      name: trimmedName,
      email: trimmedEmail,
      subject: trimmedSubject,
      message: trimmedMessage,
    });
    setInquiries((prev) => [recorded, ...prev]);
    setError('');
    setSuccess(true);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  const handleDeleteInquiry = (id: string) => {
    setInquiries(deleteInquiry(id));
  };

  const formatDate = (iso: string) => {
    try {
      return new Intl.DateTimeFormat('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }).format(new Date(iso));
    } catch {
      return iso;
    }
  };

  return (
    <div className="bg-light-surface-container py-12 px-4 sm:px-6 flex-1">
      <div className="max-w-[1140px] mx-auto flex flex-col gap-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Channels */}
          <aside className="lg:col-span-5 relative overflow-hidden rounded-xl bg-light-secondary text-light-on-secondary p-8 md:p-10 flex flex-col gap-8 shadow-sm">
            <div
              aria-hidden="true"
              className="absolute -bottom-16 -right-16 w-52 h-52 rounded-full bg-light-primary opacity-85 pointer-events-none"
            />

            <div className="relative z-10 flex flex-col gap-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-soft-pink-accent">
                Direct Channels
              </span>
              <h1 className="font-headline text-[30px] md:text-[36px] font-bold tracking-[-0.5px] text-light-on-secondary leading-tight">
                Get in Touch
              </h1>
              <p className="text-sm leading-relaxed text-soft-pink">
                Available for software development internships, academic collaborations, and campus
                placement interviews.
              </p>
            </div>

            <div className="relative z-10 flex flex-col gap-3.5">
              {data.email ? (
                <a
                  href={`mailto:${data.email}`}
                  className="flex items-center gap-4 p-4 rounded-lg bg-light-primary/45 hover:bg-light-primary/75 transition-colors"
                >
                  <span className="w-11 h-11 rounded-full bg-light-surface text-light-primary inline-flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="flex flex-col min-w-0">
                    <span className="text-xs font-semibold text-soft-pink-accent">Email Address</span>
                    <span className="text-[15px] font-semibold text-light-on-secondary break-all">
                      {data.email}
                    </span>
                  </div>
                </a>
              ) : (
                <div className="flex items-center gap-4 p-4 rounded-lg bg-light-primary/45">
                  <span className="w-11 h-11 rounded-full bg-light-surface text-light-primary inline-flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="flex flex-col min-w-0">
                    <span className="text-xs font-semibold text-soft-pink-accent">Email Address</span>
                    <span className="text-[15px] font-medium text-soft-pink/80">Not added yet</span>
                  </div>
                </div>
              )}

              {data.phone ? (
                <a
                  href={`tel:${data.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-4 p-4 rounded-lg bg-light-primary/45 hover:bg-light-primary/75 transition-colors"
                >
                  <span className="w-11 h-11 rounded-full bg-light-surface text-light-primary inline-flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold text-soft-pink-accent">Phone Number</span>
                    <span className="text-[15px] font-semibold text-light-on-secondary tabular-nums">
                      {data.phone}
                    </span>
                  </div>
                </a>
              ) : (
                <div className="flex items-center gap-4 p-4 rounded-lg bg-light-primary/45">
                  <span className="w-11 h-11 rounded-full bg-light-surface text-light-primary inline-flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold text-soft-pink-accent">Phone Number</span>
                    <span className="text-[15px] font-medium text-soft-pink/80">Not added yet</span>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-4 p-4 rounded-lg bg-light-primary/45">
                <span className="w-11 h-11 rounded-full bg-light-surface text-light-primary inline-flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-soft-pink-accent">Location</span>
                  <span
                    className={`text-[15px] ${
                      data.location
                        ? 'font-semibold text-light-on-secondary'
                        : 'font-medium text-soft-pink/80'
                    }`}
                  >
                    {data.location || 'Not added yet'}
                  </span>
                </div>
              </div>

              {data.linkedin && (
                <a
                  href={
                    /^https?:\/\//i.test(data.linkedin)
                      ? data.linkedin
                      : `https://${data.linkedin}`
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-lg bg-light-primary/45 hover:bg-light-primary/75 transition-colors"
                >
                  <span className="w-11 h-11 rounded-full bg-light-surface text-light-primary inline-flex items-center justify-center shrink-0">
                    <Briefcase className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="flex flex-col min-w-0">
                    <span className="text-xs font-semibold text-soft-pink-accent">
                      LinkedIn Profile
                    </span>
                    <span className="text-[15px] font-semibold text-light-on-secondary break-all">
                      {data.linkedin}
                    </span>
                  </div>
                </a>
              )}

              {data.github && (
                <a
                  href={
                    /^https?:\/\//i.test(data.github) ? data.github : `https://${data.github}`
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-lg bg-light-primary/45 hover:bg-light-primary/75 transition-colors"
                >
                  <span className="w-11 h-11 rounded-full bg-light-surface text-light-primary inline-flex items-center justify-center shrink-0">
                    <Code2 className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="flex flex-col min-w-0">
                    <span className="text-xs font-semibold text-soft-pink-accent">
                      GitHub Profile
                    </span>
                    <span className="text-[15px] font-semibold text-light-on-secondary break-all">
                      {data.github}
                    </span>
                  </div>
                </a>
              )}
            </div>
          </aside>

          {/* Right Column: Interactive Contact Form */}
          <section className="lg:col-span-7 bg-light-surface rounded-xl border border-light-outline-variant shadow-sm p-8 md:p-10 flex flex-col gap-6">
            <div className="flex flex-col gap-1.5 border-b border-light-outline-variant pb-4">
              <h2 className="font-headline text-2xl font-bold text-light-on-surface">
                Send a Message
              </h2>
              <p className="text-sm text-light-on-surface-variant">
                Fill out the form below and I will respond within 24 hours.
              </p>
            </div>

            {success && (
              <div
                role="status"
                className="rounded-lg bg-light-primary-container border border-soft-pink-border p-4 flex items-center gap-3 text-light-on-primary-container"
              >
                <CheckCircle2 className="w-5 h-5 text-light-primary shrink-0" aria-hidden="true" />
                <p className="text-sm font-medium">
                  Thank you! Your message has been recorded for{' '}
                  {data.displayName || 'your portfolio'}.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="flex flex-col gap-1.5 w-full">
                  <span className="text-sm font-semibold text-light-on-surface">Your Name</span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface px-4 py-2.5 text-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary-container outline-none transition-colors"
                  />
                </label>

                <label className="flex flex-col gap-1.5 w-full">
                  <span className="text-sm font-semibold text-light-on-surface">Email Address</span>
                  <div className="relative flex items-center">
                    <Mail
                      className="w-4 h-4 text-light-on-surface-variant absolute left-3.5 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      inputMode="email"
                      className="w-full rounded-md border border-light-outline-variant bg-light-surface pl-10 pr-4 py-2.5 text-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary-container outline-none transition-colors"
                    />
                  </div>
                </label>
              </div>

              <label className="flex flex-col gap-1.5 w-full">
                <span className="text-sm font-semibold text-light-on-surface">Subject</span>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Internship opportunity, project inquiry, etc."
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface px-4 py-2.5 text-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary-container outline-none transition-colors"
                />
              </label>

              <label className="flex flex-col gap-1.5 w-full">
                <span className="text-sm font-semibold text-light-on-surface">Message</span>
                <textarea
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message here..."
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface px-4 py-3 text-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary-container outline-none transition-colors resize-y"
                />
              </label>

              {error && (
                <p role="alert" className="text-xs font-semibold text-error">
                  {error}
                </p>
              )}

              <div className="pt-2 flex items-center justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-light-primary text-light-on-primary text-sm font-semibold shadow-sm hover:bg-light-secondary transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <span>Send Message</span>
                  <Send className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          </section>
        </div>

        {/* Recorded Inquiries Inbox (visible when signed in) */}
        {session && (
          <section className="bg-light-surface rounded-xl border border-light-outline-variant shadow-sm p-6 md:p-8 flex flex-col gap-5">
            <div className="flex items-center justify-between gap-4 border-b border-light-outline-variant pb-4">
              <div className="flex items-center gap-2.5">
                <Inbox className="w-5 h-5 text-light-primary" aria-hidden="true" />
                <h2 className="font-headline text-xl font-bold text-light-on-surface">
                  Placement &amp; Contact Inquiries
                </h2>
              </div>
              <span className="text-xs font-semibold text-light-on-surface-variant tabular-nums">
                {inquiries.length} {inquiries.length === 1 ? 'message' : 'messages'}
              </span>
            </div>

            {inquiries.length === 0 ? (
              <p className="text-sm text-light-on-surface-variant py-4">
                No inquiries recorded yet. Messages submitted through the form above will appear
                here.
              </p>
            ) : (
              <div className="divide-y divide-light-outline-variant">
                {inquiries.map((inq) => (
                  <article key={inq.id} className="py-4 flex flex-col gap-2">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex flex-col gap-0.5">
                        <h3 className="text-[15px] font-semibold text-light-on-surface">
                          {inq.subject}
                        </h3>
                        <p className="text-xs text-light-on-surface-variant">
                          {inq.name} · {inq.email} ·{' '}
                          <span className="tabular-nums">{formatDate(inq.submittedAt)}</span>
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteInquiry(inq.id)}
                        aria-label={`Delete message from ${inq.name}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-light-on-surface-variant hover:text-error transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Remove</span>
                      </button>
                    </div>
                    <p className="text-sm text-light-on-surface-variant leading-relaxed">
                      {inq.message}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
