import { useEffect, useState } from 'react';
import { X, Copy, Check, ArrowUpRight, Mail, FileDown } from 'lucide-react';
import type { ProfileData } from '../data/portfolioData';

interface ContactModalProps {
  isOpen: boolean;
  profile: ProfileData;
  onClose: () => void;
}

export function ContactModal({ isOpen, profile, onClose }: ContactModalProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('Engineering Opportunities & Technical Collaboration');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const copyValue = async (text: string, type: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === 'email') {
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 1800);
      } else {
        setCopiedPhone(true);
        setTimeout(() => setCopiedPhone(false), 1800);
      }
    } catch {
      // Ignore if clipboard access is denied
    }
  };

  const handleCompose = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `Hello ${profile.fullName},\n\n${message || 'I would like to discuss an engineering opportunity or technical collaboration.'}\n\nBest regards,\n${senderName || 'Sender'}`;
    const mailto = `mailto:${encodeURIComponent(profile.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  };

  return (
    <div
      className="backdrop-enter fixed inset-0 z-50 flex items-center justify-center bg-[#060F21]/80 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
    >
      <div
        className="modal-enter surface-gradient-card w-full max-w-xl overflow-hidden rounded-lg border border-blue-950/15 text-[#0B1120] dark:border-sky-300/20 dark:text-[#F1F5F9]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="surface-gradient-panel flex items-start justify-between gap-4 border-b border-blue-950/10 px-6 py-4 dark:border-sky-300/15">
          <div>
            <p className="font-mono text-xs font-semibold text-[#1D4ED8] dark:text-[#38BDF8]">Communication Channels</p>
            <h2 id="contact-modal-title" className="mt-1 font-display text-2xl font-semibold tracking-tight">
              Contact {profile.fullName}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-md border border-blue-950/15 text-[#0B1120] transition-colors hover:bg-[#0B1120] hover:text-white dark:border-sky-300/20 dark:text-[#F1F5F9] dark:hover:bg-white dark:hover:text-[#0B1528]"
            aria-label="Close contact dialog"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[80vh] space-y-5 overflow-y-auto p-6">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="surface-gradient-panel flex items-center justify-between gap-2 rounded-md border border-blue-950/10 px-4 py-3 dark:border-sky-300/15">
              <div className="min-w-0">
                <p className="font-mono text-xs text-[#475569] dark:text-[#94A3B8]">Email</p>
                <p className="truncate font-mono text-xs font-semibold">{profile.email}</p>
              </div>
              <button
                type="button"
                onClick={() => copyValue(profile.email, 'email')}
                className="shrink-0 rounded-md border border-blue-950/15 bg-white p-1.5 transition-colors hover:border-[#1D4ED8] dark:border-sky-300/20 dark:bg-[#152645] dark:hover:border-[#38BDF8]"
                aria-label="Copy email address"
              >
                {copiedEmail ? <Check className="h-3.5 w-3.5 text-[#38BDF8]" /> : <Copy className="h-3.5 w-3.5" />}
              </button>
            </div>

            <div className="surface-gradient-panel flex items-center justify-between gap-2 rounded-md border border-blue-950/10 px-4 py-3 dark:border-sky-300/15">
              <div className="min-w-0">
                <p className="font-mono text-xs text-[#475569] dark:text-[#94A3B8]">Phone / WA</p>
                <p className="truncate font-mono text-xs font-semibold tabular-nums">{profile.phone}</p>
              </div>
              <button
                type="button"
                onClick={() => copyValue(profile.phone, 'phone')}
                className="shrink-0 rounded-md border border-blue-950/15 bg-white p-1.5 transition-colors hover:border-[#1D4ED8] dark:border-sky-300/20 dark:bg-[#152645] dark:hover:border-[#38BDF8]"
                aria-label="Copy phone number"
              >
                {copiedPhone ? <Check className="h-3.5 w-3.5 text-[#38BDF8]" /> : <Copy className="h-3.5 w-3.5" />}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 border-y border-blue-950/10 py-3 text-xs font-medium dark:border-sky-300/15">
            <a
              href={profile.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 underline underline-offset-4 transition-colors hover:text-[#1D4ED8] dark:hover:text-[#38BDF8]"
            >
              <span>WhatsApp</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 underline underline-offset-4 transition-colors hover:text-[#1D4ED8] dark:hover:text-[#38BDF8]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={profile.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 underline underline-offset-4 transition-colors hover:text-[#1D4ED8] dark:hover:text-[#38BDF8]"
            >
              <span>Instagram ({profile.instagramHandle})</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={profile.cvPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#1D4ED8] underline underline-offset-4 hover:opacity-80 dark:text-[#38BDF8]"
            >
              <FileDown className="h-3.5 w-3.5" />
              <span>Original PDF CV</span>
            </a>
          </div>

          <form onSubmit={handleCompose} className="space-y-3">
            <label className="block">
              <span className="text-xs font-medium">Your Name</span>
              <input
                type="text"
                required
                placeholder="Full name or company"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                className="mt-1 w-full rounded-md border border-blue-950/15 bg-[#F4F8FF] px-3 py-2 text-sm text-[#0B1120] placeholder:text-[#64748B] focus:border-[#2563EB] dark:border-sky-300/20 dark:bg-[#0D1A33] dark:text-[#F1F5F9] dark:placeholder:text-slate-400"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium">Subject</span>
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="mt-1 w-full rounded-md border border-blue-950/15 bg-[#F4F8FF] px-3 py-2 text-sm text-[#0B1120] focus:border-[#2563EB] dark:border-sky-300/20 dark:bg-[#0D1A33] dark:text-[#F1F5F9]"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium">Message</span>
              <textarea
                rows={3}
                required
                placeholder="Share details about the role, project scope, or interview schedule..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-1 w-full rounded-md border border-blue-950/15 bg-[#F4F8FF] px-3 py-2 text-sm text-[#0B1120] placeholder:text-[#64748B] focus:border-[#2563EB] dark:border-sky-300/20 dark:bg-[#0D1A33] dark:text-[#F1F5F9] dark:placeholder:text-slate-400"
              />
            </label>
            <div className="pt-2">
              <button
                type="submit"
                className="btn-gradient-primary inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-xs font-medium text-white"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Send via Email App</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
