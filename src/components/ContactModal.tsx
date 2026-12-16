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
      className="backdrop-enter fixed inset-0 z-50 flex items-center justify-center bg-[#04060A]/80 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
    >
      <div
        className="modal-enter w-full max-w-xl overflow-hidden rounded-lg border border-slate-900/15 bg-white text-[#0B1120] dark:border-white/15 dark:bg-[#0E1218] dark:text-[#F1F5F9]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-900/10 bg-[#EDF1F6] px-6 py-4 dark:border-white/10 dark:bg-[#07090D]">
          <div>
            <p className="font-mono text-xs text-[#1D4ED8] dark:text-[#60A5FA]">Communication Channels</p>
            <h2 id="contact-modal-title" className="mt-1 font-display text-2xl font-semibold tracking-tight">
              Contact {profile.fullName}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-md border border-slate-900/15 text-[#0B1120] transition-colors hover:bg-[#0B1120] hover:text-white dark:border-white/15 dark:text-[#F1F5F9] dark:hover:bg-white dark:hover:text-[#07090D]"
            aria-label="Close contact dialog"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[80vh] space-y-5 overflow-y-auto p-6">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="flex items-center justify-between gap-2 rounded-md border border-slate-900/10 bg-[#F4F6F9] px-4 py-3 dark:border-white/10 dark:bg-[#141923]">
              <div className="min-w-0">
                <p className="font-mono text-xs text-[#475569] dark:text-[#94A3B8]">Email</p>
                <p className="truncate font-mono text-xs font-semibold">{profile.email}</p>
              </div>
              <button
                type="button"
                onClick={() => copyValue(profile.email, 'email')}
                className="shrink-0 rounded-md border border-slate-900/15 bg-white p-1.5 transition-colors hover:border-[#1D4ED8] dark:border-white/15 dark:bg-[#0E1218] dark:hover:border-[#3B82F6]"
                aria-label="Copy email address"
              >
                {copiedEmail ? <Check className="h-3.5 w-3.5 text-[#3B82F6]" /> : <Copy className="h-3.5 w-3.5" />}
              </button>
            </div>

            <div className="flex items-center justify-between gap-2 rounded-md border border-slate-900/10 bg-[#F4F6F9] px-4 py-3 dark:border-white/10 dark:bg-[#141923]">
              <div className="min-w-0">
                <p className="font-mono text-xs text-[#475569] dark:text-[#94A3B8]">Phone / WA</p>
                <p className="truncate font-mono text-xs font-semibold tabular-nums">{profile.phone}</p>
              </div>
              <button
                type="button"
                onClick={() => copyValue(profile.phone, 'phone')}
                className="shrink-0 rounded-md border border-slate-900/15 bg-white p-1.5 transition-colors hover:border-[#1D4ED8] dark:border-white/15 dark:bg-[#0E1218] dark:hover:border-[#3B82F6]"
                aria-label="Copy phone number"
              >
                {copiedPhone ? <Check className="h-3.5 w-3.5 text-[#3B82F6]" /> : <Copy className="h-3.5 w-3.5" />}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 border-y border-slate-900/10 py-3 text-xs font-medium dark:border-white/10">
            <a
              href={profile.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 underline underline-offset-4 transition-colors hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]"
            >
              <span>WhatsApp</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 underline underline-offset-4 transition-colors hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={profile.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 underline underline-offset-4 transition-colors hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]"
            >
              <span>Instagram ({profile.instagramHandle})</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={profile.cvPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#1D4ED8] underline underline-offset-4 hover:opacity-80 dark:text-[#60A5FA]"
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
                className="mt-1 w-full rounded-md border border-slate-900/15 bg-[#F4F6F9] px-3 py-2 text-sm text-[#0B1120] placeholder:text-[#64748B] focus:border-[#2563EB] dark:border-white/15 dark:bg-[#141923] dark:text-[#F1F5F9] dark:placeholder:text-slate-500"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium">Subject</span>
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="mt-1 w-full rounded-md border border-slate-900/15 bg-[#F4F6F9] px-3 py-2 text-sm text-[#0B1120] focus:border-[#2563EB] dark:border-white/15 dark:bg-[#141923] dark:text-[#F1F5F9]"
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
                className="mt-1 w-full rounded-md border border-slate-900/15 bg-[#F4F6F9] px-3 py-2 text-sm text-[#0B1120] placeholder:text-[#64748B] focus:border-[#2563EB] dark:border-white/15 dark:bg-[#141923] dark:text-[#F1F5F9] dark:placeholder:text-slate-500"
              />
            </label>
            <div className="pt-2">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-md bg-[#2563EB] px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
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
