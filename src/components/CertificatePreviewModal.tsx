import { useEffect } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import type { CertificationItem } from '../data/portfolioData';

interface CertificatePreviewModalProps {
  certificate: CertificationItem | null;
  onClose: () => void;
}

export function CertificatePreviewModal({ certificate, onClose }: CertificatePreviewModalProps) {
  useEffect(() => {
    if (!certificate) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [certificate, onClose]);

  if (!certificate) return null;

  return (
    <div
      className="backdrop-enter fixed inset-0 z-50 flex items-center justify-center bg-[#060F21]/85 p-3 backdrop-blur-sm md:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
    >
      <div
        className="modal-enter surface-gradient-card flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-lg border border-blue-950/15 text-[#0B1120] dark:border-sky-300/20 dark:text-[#F1F5F9]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="surface-gradient-panel flex items-start justify-between gap-4 border-b border-blue-950/10 px-6 py-4 dark:border-sky-300/15">
          <div className="min-w-0">
            <p className="font-mono text-xs font-semibold text-[#1D4ED8] dark:text-[#38BDF8]">
              {certificate.issuer} · {certificate.dateLabel}
            </p>
            <h2 id="cert-modal-title" className="mt-1 font-display text-lg font-semibold tracking-tight md:text-xl">
              {certificate.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-blue-950/15 text-[#0B1120] transition-colors hover:bg-[#0B1120] hover:text-white dark:border-sky-300/20 dark:text-[#F1F5F9] dark:hover:bg-white dark:hover:text-[#0B1528]"
            aria-label="Close certificate preview"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-auto bg-[#0B162C] p-4">
          {certificate.image ? (
            <img
              src={certificate.image}
              alt={`Certificate scan for ${certificate.title}`}
              className="mx-auto max-h-[70vh] w-auto rounded-md border border-sky-300/20 bg-white object-contain"
            />
          ) : (
            <p className="py-12 text-center font-mono text-xs text-slate-400">
              Certificate scan preview is not available yet.
            </p>
          )}
        </div>

        <div className="surface-gradient-panel flex flex-wrap items-center justify-between gap-3 border-t border-blue-950/10 px-6 py-3.5 dark:border-sky-300/15">
          <span className="font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
            Ref: {certificate.credentialId}
          </span>
          {certificate.verifyUrl && (
            <a
              href={certificate.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gradient-primary inline-flex items-center gap-1.5 rounded-md px-4 py-2 text-xs font-medium text-white whitespace-nowrap"
            >
              <span>Verify Credential</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
