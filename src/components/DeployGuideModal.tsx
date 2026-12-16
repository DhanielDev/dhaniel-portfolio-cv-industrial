import { useEffect, useState } from 'react';
import { X, Copy, Check, ArrowUpRight } from 'lucide-react';

interface DeployGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const GIT_COMMANDS = `git init
git add .
git commit -m "Initial release: engineering portfolio and CV"
git branch -M main
git remote add origin https://github.com/USERNAME/your-portfolio.git
git push -u origin main`;

const CF_SETTINGS = [
  { label: 'Production branch', value: 'main' },
  { label: 'Framework preset', value: 'Vite' },
  { label: 'Build command', value: 'npm run build' },
  { label: 'Build output directory', value: 'dist' },
  { label: 'Environment variable', value: 'NODE_VERSION = 20' }
];

export function DeployGuideModal({ isOpen, onClose }: DeployGuideModalProps) {
  const [copied, setCopied] = useState(false);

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

  const copyCommands = async () => {
    try {
      await navigator.clipboard.writeText(GIT_COMMANDS);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore if clipboard access is denied
    }
  };

  return (
    <div
      className="backdrop-enter fixed inset-0 z-50 flex items-center justify-center bg-[#04060A]/80 p-3 backdrop-blur-sm md:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="deploy-guide-title"
    >
      <div
        className="modal-enter flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-lg border border-slate-900/15 bg-white text-[#0B1120] dark:border-white/15 dark:bg-[#0E1218] dark:text-[#F1F5F9]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-900/10 bg-[#EDF1F6] px-6 py-4 dark:border-white/10 dark:bg-[#07090D]">
          <div>
            <p className="font-mono text-xs text-[#1D4ED8] dark:text-[#60A5FA]">Free Global Hosting Guide</p>
            <h2 id="deploy-guide-title" className="mt-1 font-display text-2xl font-semibold tracking-tight">
              Deploy via GitHub & Cloudflare Pages
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-slate-900/15 text-[#0B1120] transition-colors hover:bg-[#0B1120] hover:text-white dark:border-white/15 dark:text-[#F1F5F9] dark:hover:bg-white dark:hover:text-[#07090D]"
            aria-label="Close deploy guide"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-8 overflow-y-auto px-6 py-6 md:px-8">
          <p className="text-sm leading-relaxed text-[#475569] dark:text-slate-300">
            This project already includes <code className="font-mono text-xs font-semibold">public/_redirects</code> and{' '}
            <code className="font-mono text-xs font-semibold">public/_headers</code>, ready to serve on Cloudflare Pages&apos;
            global edge network at zero monthly cost. Every <code className="font-mono text-xs font-semibold">git push</code>{' '}
            triggers an automatic rebuild and live update.
          </p>

          <div className="border-t border-slate-900/10 pt-6 dark:border-white/10">
            <h3 className="font-display text-base font-semibold">01. Commit & Push to GitHub</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#475569] dark:text-[#94A3B8]">
              Create a new GitHub repository (public or private), then run the following commands inside your project directory:
            </p>
            <div className="relative mt-3 overflow-hidden rounded-md border border-slate-900/15 bg-[#07090D] p-4 text-[#F1F5F9] dark:border-white/10">
              <button
                type="button"
                onClick={copyCommands}
                className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-md border border-white/20 px-2.5 py-1 text-xs font-medium text-white transition-colors hover:border-[#3B82F6] hover:text-[#60A5FA]"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
              <pre className="overflow-x-auto pr-20 font-mono text-xs leading-relaxed">{GIT_COMMANDS}</pre>
            </div>
          </div>

          <div className="border-t border-slate-900/10 pt-6 dark:border-white/10">
            <h3 className="font-display text-base font-semibold">02. Connect Repository in Cloudflare Pages</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#475569] dark:text-[#94A3B8]">
              Open Cloudflare Dashboard → Workers &amp; Pages → Create → Pages → Connect to Git, choose your repository, and apply these build settings:
            </p>
            <div className="mt-3 overflow-hidden rounded-md border border-slate-900/10 dark:border-white/10">
              <table className="w-full text-left text-xs">
                <tbody className="divide-y divide-slate-900/10 dark:divide-white/10">
                  {CF_SETTINGS.map((row) => (
                    <tr key={row.label} className="bg-[#F4F6F9] dark:bg-[#141923]">
                      <th className="w-1/2 px-4 py-3 font-medium text-[#475569] dark:text-[#94A3B8]">
                        {row.label}
                      </th>
                      <td className="px-4 py-3 font-mono font-semibold text-[#0B1120] dark:text-[#F1F5F9]">
                        {row.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="border-t border-slate-900/10 pt-6 dark:border-white/10">
            <h3 className="font-display text-base font-semibold">03. Ongoing Update Workflow</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
              Use the <strong>Edit Data</strong> button on the main page to adjust your profile, projects, or education, then export the JSON backup and update{' '}
              <code className="font-mono text-xs font-semibold">src/data/portfolioData.ts</code> before running{' '}
              <code className="font-mono text-xs font-semibold">git commit</code> and{' '}
              <code className="font-mono text-xs font-semibold">git push</code>. Your site publishes to{' '}
              <span className="font-mono text-xs">.pages.dev</span> (or a custom domain with free SSL).
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-900/10 bg-[#EDF1F6] px-6 py-4 dark:border-white/10 dark:bg-[#07090D]">
          <a
            href="https://dash.cloudflare.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-[#2563EB] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
          >
            <span>Open Cloudflare Dashboard</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-slate-900/15 bg-white px-4 py-2 text-xs font-medium transition-colors hover:border-[#1D4ED8] whitespace-nowrap dark:border-white/15 dark:bg-[#141923] dark:hover:border-[#3B82F6]"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
