import { Check, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { FormEvent, useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { useMagneticIcon } from './InteractiveIcon';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const phoneMagnetic = useMagneticIcon(6, 10);
  const linkedinMagnetic = useMagneticIcon(6, 10);
  const githubMagnetic = useMagneticIcon(6, 10);
  const locationMagnetic = useMagneticIcon(6, 10);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in your name, email, and message.');
      return;
    }
    if (!email.includes('@') || !email.includes('.')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-14 sm:py-16 scroll-mt-20">
      <div className="mb-8 flex items-center gap-3">
        <span className="inline-flex items-center justify-center rounded border border-ink bg-marigold px-2.5 py-1 font-mono text-xs font-bold tabular-nums text-ink">
          08
        </span>
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink">
          Contact Me
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
        {/* Left Card: Get In Touch (Inspired by image_cade4843.png) */}
        <div className="lg:col-span-5 rounded-2xl border-2 border-ink bg-paper p-6 sm:p-8 shadow-[5px_5px_0px_#1c1815] flex flex-col justify-between">
          <div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink">
              Get In Touch
            </h3>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-ink-muted">
              Open to internships, software engineering roles, research collaborations, and
              exciting AI or full-stack projects. Feel free to reach out!
            </p>

            {/* Full-width Primary Email Bar */}
            <button
              type="button"
              onClick={handleCopyEmail}
              className="group mt-6 flex w-full items-center justify-between gap-3 rounded-lg border-2 border-ink bg-terracotta px-4 py-3 text-left font-mono text-sm font-semibold text-canvas shadow-[3px_3px_0px_#1c1815] transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
            >
              <span className="flex items-center gap-3 min-w-0">
                <Mail className="h-4 w-4 shrink-0 transition-transform duration-200 ease-out group-hover:-rotate-12 group-hover:scale-115" />
                <span className="truncate">{PROFILE.email}</span>
              </span>
              <span className="inline-flex items-center gap-1 text-xs uppercase tracking-wider shrink-0">
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 scale-110" />
                    Copied
                  </>
                ) : (
                  'Copy'
                )}
              </span>
            </button>
          </div>

          {/* 2x2 Contact Info Grid with magnetic interactive icons */}
          <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
              onMouseMove={phoneMagnetic.handlers.onMouseMove}
              onMouseEnter={phoneMagnetic.handlers.onMouseEnter}
              onMouseLeave={phoneMagnetic.handlers.onMouseLeave}
              className="group flex flex-col items-center justify-center rounded-xl border border-hairline bg-canvas px-4 py-5 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-marigold-deep hover:shadow-[3px_3px_0px_#1c1815,0_0_24px_rgba(242,183,5,0.5)]"
            >
              <motion.span
                style={phoneMagnetic.iconStyle}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-ink bg-marigold text-ink transition-shadow duration-150 group-hover:shadow-[2px_2px_0px_#1c1815]"
              >
                <Phone className="h-4 w-4 transition-transform duration-200 ease-out group-hover:rotate-12 group-hover:scale-110" />
              </motion.span>
              <span className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                Phone
              </span>
              <span className="mt-1 font-mono text-xs sm:text-sm font-semibold tabular-nums text-ink">
                {PROFILE.phone}
              </span>
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              onMouseMove={linkedinMagnetic.handlers.onMouseMove}
              onMouseEnter={linkedinMagnetic.handlers.onMouseEnter}
              onMouseLeave={linkedinMagnetic.handlers.onMouseLeave}
              className="group flex flex-col items-center justify-center rounded-xl border border-hairline bg-canvas px-4 py-5 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-cobalt hover:shadow-[3px_3px_0px_#1c1815,0_0_24px_rgba(58,95,160,0.42)]"
            >
              <motion.span
                style={linkedinMagnetic.iconStyle}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-ink bg-cobalt text-canvas transition-shadow duration-150 group-hover:shadow-[2px_2px_0px_#1c1815]"
              >
                <Linkedin className="h-4 w-4 transition-transform duration-200 ease-out group-hover:-rotate-6 group-hover:scale-115" />
              </motion.span>
              <span className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                LinkedIn
              </span>
              <span className="mt-1 text-sm font-semibold text-ink">
                {PROFILE.name}
              </span>
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              onMouseMove={githubMagnetic.handlers.onMouseMove}
              onMouseEnter={githubMagnetic.handlers.onMouseEnter}
              onMouseLeave={githubMagnetic.handlers.onMouseLeave}
              className="group flex flex-col items-center justify-center rounded-xl border border-hairline bg-canvas px-4 py-5 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-plum hover:shadow-[3px_3px_0px_#1c1815,0_0_24px_rgba(140,59,102,0.42)]"
            >
              <motion.span
                style={githubMagnetic.iconStyle}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-ink bg-plum text-canvas transition-shadow duration-150 group-hover:shadow-[2px_2px_0px_#1c1815]"
              >
                <Github className="h-4 w-4 transition-transform duration-200 ease-out group-hover:rotate-6 group-hover:scale-115" />
              </motion.span>
              <span className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                GitHub
              </span>
              <span className="mt-1 font-mono text-sm font-semibold text-ink">
                layams11
              </span>
            </a>

            <div
              onMouseMove={locationMagnetic.handlers.onMouseMove}
              onMouseEnter={locationMagnetic.handlers.onMouseEnter}
              onMouseLeave={locationMagnetic.handlers.onMouseLeave}
              className="group flex flex-col items-center justify-center rounded-xl border border-hairline bg-canvas px-4 py-5 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-sage hover:shadow-[3px_3px_0px_#1c1815,0_0_24px_rgba(61,122,90,0.42)]"
            >
              <motion.span
                style={locationMagnetic.iconStyle}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-ink bg-sage text-canvas transition-shadow duration-150 group-hover:shadow-[2px_2px_0px_#1c1815]"
              >
                <MapPin className="h-4 w-4 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:scale-115" />
              </motion.span>
              <span className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                Location
              </span>
              <span className="mt-1 text-sm font-semibold text-ink">
                Chennai, India
              </span>
            </div>
          </div>
        </div>

        {/* Right Card: Vertical Contact Form matching reference */}
        <div className="lg:col-span-7 rounded-2xl border-2 border-ink bg-paper p-6 sm:p-8 shadow-[5px_5px_0px_#1c1815] flex flex-col justify-between">
          {submitted ? (
            <div className="my-auto py-8">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-sage">
                Message Ready
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-ink">
                Thank you, {name}.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Your note{subject ? ` regarding "${subject}"` : ''} has been prepared. Click
                below to launch your email client directly or send another inquiry.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                    subject || `Portfolio Inquiry from ${name}`
                  )}&body=${encodeURIComponent(message)}`}
                  className="group inline-flex items-center gap-2 rounded-lg border-2 border-ink bg-marigold px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.1em] text-ink shadow-[2px_2px_0px_#1c1815] hover:bg-marigold-deep"
                >
                  <Mail className="h-4 w-4 transition-transform duration-200 group-hover:-rotate-12 group-hover:scale-110" />
                  Send via Email Client
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setSubject('');
                    setMessage('');
                  }}
                  className="inline-flex items-center rounded-lg border border-ink bg-canvas px-4 py-2.5 font-mono text-xs font-semibold text-ink hover:bg-paper cursor-pointer"
                >
                  Send Another Note
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="mt-1.5 w-full rounded-lg border border-ink/30 bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/65 focus:border-ink focus:outline-none"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1.5 w-full rounded-lg border border-ink/30 bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/65 focus:border-ink focus:outline-none"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Project Opportunity / Collaboration"
                  className="mt-1.5 w-full rounded-lg border border-ink/30 bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/65 focus:border-ink focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Hi Laya, I saw your portfolio and would love to discuss..."
                  className="mt-1.5 w-full rounded-lg border border-ink/30 bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/65 focus:border-ink focus:outline-none"
                  required
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-semibold text-terracotta">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-2 rounded-lg border-2 border-ink bg-marigold px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.12em] text-ink shadow-[3px_3px_0px_#1c1815] transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Send Message</span>
                <Send className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:scale-110" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
