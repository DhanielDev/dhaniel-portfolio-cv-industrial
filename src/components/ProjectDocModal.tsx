import { useEffect, useState } from 'react';
import { X, ArrowUpRight, Copy, Check, Printer } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { SchematicGraphic } from './SchematicGraphic';
import { getNextImageFallback } from '../utils/imageFallback';
import { LiteYouTubePlayer, extractYouTubeId } from './LiteYouTubePlayer';

interface ProjectDocModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDocModal({ project, onClose }: ProjectDocModalProps) {
  const [imgError, setImgError] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [imgSrc, setImgSrc] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    setImgError(false);
    setActiveIndex(0);
    setCopiedLink(false);
  }, [project?.id]);

  useEffect(() => {
    setImgError(false);
    const currentList =
      project?.gallery && project.gallery.length > 0
        ? project.gallery
        : project?.image
          ? [{ src: project.image, caption: project.imageAlt }]
          : [];
    const target = currentList[activeIndex] ?? currentList[0];
    setImgSrc(target?.src || '');
  }, [project, activeIndex]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  const gallery =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : project.image
        ? [{ src: project.image, caption: project.imageAlt }]
        : [];

  const activeMedia = gallery[activeIndex] ?? gallery[0];
  const actionUrl = project.externalUrl || project.repoUrl;
  const actionLabel = project.externalUrl
    ? project.externalLabel || 'Open Reference Link'
    : 'Open GitHub Repository';

  const handleCopyUrl = async () => {
    if (!actionUrl) return;
    try {
      await navigator.clipboard.writeText(actionUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 1800);
    } catch {
      // Ignore if clipboard access is denied
    }
  };

  return (
    <div
      className="backdrop-enter fixed inset-0 z-50 flex items-center justify-center bg-[#060F21]/80 p-3 backdrop-blur-sm md:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-doc-title"
    >
      <div
        className="modal-enter surface-gradient-card relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-lg border border-blue-950/15 text-[#0B1120] dark:border-sky-300/20 dark:text-[#F1F5F9]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="surface-gradient-panel flex items-start justify-between gap-4 border-b border-blue-950/10 px-6 py-4 dark:border-sky-300/15">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
              <span className="font-semibold text-[#1D4ED8] dark:text-[#38BDF8]">{project.code}</span>
              <span aria-hidden="true">·</span>
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{project.year}</span>
              <span aria-hidden="true">·</span>
              <span>{project.duration}</span>
            </div>
            <h2
              id="project-doc-title"
              className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-[#0B1120] md:text-3xl dark:text-[#F1F5F9]"
            >
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-blue-950/15 text-[#0B1120] transition-colors hover:bg-[#0B1120] hover:text-white dark:border-sky-300/20 dark:text-[#F1F5F9] dark:hover:bg-white dark:hover:text-[#0B1528]"
            aria-label="Close project documentation"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-6 md:px-8 md:py-8">
          <div className="overflow-hidden rounded-md border border-blue-950/10 bg-[#0B162C] dark:border-sky-300/15">
            <div className="flex aspect-video w-full items-center justify-center overflow-hidden">
              {activeMedia && imgSrc && !imgError ? (
                <img
                  key={imgSrc}
                  src={imgSrc}
                  alt={activeMedia.caption}
                  referrerPolicy="no-referrer"
                  decoding="async"
                  onError={() => {
                    const next = getNextImageFallback(imgSrc, activeMedia.src);
                    if (next) {
                      setImgSrc(next);
                    } else {
                      setImgError(true);
                    }
                  }}
                  className="media-fade-enter max-h-full max-w-full object-contain"
                />
              ) : (
                <SchematicGraphic type={project.schematicType} code={project.code} title={project.title} />
              )}
            </div>
            {activeMedia && (
              <div className="flex items-center justify-between gap-4 border-t border-sky-300/15 bg-[#101F3A] px-4 py-2.5 font-mono text-xs text-slate-300">
                <span className="truncate">{activeMedia.caption}</span>
                {gallery.length > 1 && (
                  <span className="shrink-0 tabular-nums text-slate-400">
                    {activeIndex + 1} / {gallery.length}
                  </span>
                )}
              </div>
            )}
          </div>

          {gallery.length > 1 && (
            <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
              {gallery.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.src}
                    type="button"
                    onClick={() => {
                      setImgError(false);
                      setActiveIndex(idx);
                    }}
                    className={`aspect-[4/3] overflow-hidden rounded-md border bg-[#0B162C] transition-all ${
                      isSelected
                        ? 'border-[#38BDF8] opacity-100 ring-1 ring-[#38BDF8]'
                        : 'border-blue-950/10 opacity-65 hover:opacity-100 dark:border-sky-300/15'
                    }`}
                    aria-label={`View photo ${idx + 1}: ${item.caption}`}
                  >
                    <img
                      src={item.src}
                      alt={item.caption}
                      className="h-full w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          )}

          {project.videoUrl && extractYouTubeId(project.videoUrl) && (
            <div className="mt-6 overflow-hidden rounded-md border border-blue-950/10 bg-[#0B162C] dark:border-sky-300/15">
              <div className="flex items-center justify-between gap-3 border-b border-sky-300/15 bg-[#101F3A] px-4 py-2.5">
                <span className="font-mono text-xs font-medium text-[#38BDF8]">
                  Project Video Demonstration
                </span>
                <a
                  href={project.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-slate-300 transition-colors hover:text-white whitespace-nowrap"
                >
                  <span>Open on YouTube</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
              <LiteYouTubePlayer
                videoId={extractYouTubeId(project.videoUrl)}
                title={`${project.title} — Video Demonstration`}
                fallbackImage={project.image}
              />
            </div>
          )}

          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
                Executive Summary
              </p>
              <p className="mt-2 whitespace-pre-line text-base leading-relaxed text-[#0B1120]/90 dark:text-slate-200">
                {project.summary}
              </p>

              <div className="mt-6 space-y-5 border-t border-slate-900/10 pt-6 dark:border-white/10">
                <div>
                  <h3 className="font-display text-base font-semibold">Problem Statement</h3>
                  <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                    {project.problem}
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold">Solution Approach</h3>
                  <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                    {project.solution}
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold">Results &amp; Impact</h3>
                  <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-[#0B1120] dark:text-slate-200">
                    {project.impact}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="surface-gradient-panel overflow-hidden rounded-lg border border-blue-950/10 dark:border-sky-300/15">
                <div className="border-b border-blue-950/10 px-4 py-3 font-mono text-xs text-[#475569] dark:border-sky-300/15 dark:text-[#94A3B8]">
                  Technical Specifications
                </div>
                <dl className="divide-y divide-slate-900/10 dark:divide-white/10">
                  <div className="grid grid-cols-5 gap-3 px-4 py-3 text-xs">
                    <dt className="col-span-2 text-[#475569] dark:text-[#94A3B8]">Context</dt>
                    <dd className="col-span-3 font-medium text-[#0B1120] dark:text-[#F1F5F9]">
                      {project.clientOrContext}
                    </dd>
                  </div>
                  <div className="grid grid-cols-5 gap-3 px-4 py-3 text-xs">
                    <dt className="col-span-2 text-[#475569] dark:text-[#94A3B8]">Role</dt>
                    <dd className="col-span-3 font-medium text-[#0B1120] dark:text-[#F1F5F9]">
                      {project.role}
                    </dd>
                  </div>
                  {project.specs.map((spec) => (
                    <div key={spec.label} className="grid grid-cols-5 gap-3 px-4 py-3 text-xs">
                      <dt className="col-span-2 text-[#475569] dark:text-[#94A3B8]">{spec.label}</dt>
                      <dd className="col-span-3 font-mono font-medium tabular-nums text-[#0B1120] dark:text-[#F1F5F9]">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                  <div className="grid grid-cols-5 gap-3 px-4 py-3 text-xs">
                    <dt className="col-span-2 text-[#475569] dark:text-[#94A3B8]">Technologies</dt>
                    <dd className="col-span-3 text-[#0B1120] dark:text-[#F1F5F9]">
                      {project.stack.join(' · ')}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-slate-900/10 pt-8 dark:border-white/10">
            <h3 className="font-display text-lg font-semibold tracking-tight">
              System Architecture &amp; Development Process
            </h3>
            {project.architecturePhases && project.architecturePhases.length > 0 ? (
              <ol
                className={`mt-4 grid gap-4 md:grid-cols-2 ${
                  project.architecturePhases.length > 4 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
                }`}
              >
                {project.architecturePhases.map((phase, index) => (
                  <li
                    key={phase.title}
                    className="surface-gradient-panel rounded-md border border-blue-950/10 p-4 dark:border-sky-300/15"
                  >
                    <span className="font-mono text-xs font-semibold tabular-nums text-[#1D4ED8] dark:text-[#38BDF8]">
                      0{index + 1}.
                    </span>
                    <h4 className="mt-1.5 font-display text-sm font-semibold text-[#0B1120] dark:text-[#F1F5F9]">
                      {phase.title}
                    </h4>
                    <p className="mt-2 whitespace-pre-line text-xs leading-relaxed text-[#475569] dark:text-slate-300">
                      {phase.body}
                    </p>
                  </li>
                ))}
              </ol>
            ) : (
              <ol className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {project.architectureSteps.map((step, index) => (
                  <li
                    key={step}
                    className="surface-gradient-panel rounded-md border border-blue-950/10 p-4 dark:border-sky-300/15"
                  >
                    <span className="font-mono text-xs font-semibold tabular-nums text-[#1D4ED8] dark:text-[#38BDF8]">
                      Phase 0{index + 1}
                    </span>
                    <p className="mt-2 text-xs leading-relaxed text-[#475569] dark:text-slate-300">{step}</p>
                  </li>
                ))}
              </ol>
            )}
          </div>

          {project.contributions && project.contributions.length > 0 && (
            <div className="mt-10 border-t border-blue-950/10 pt-8 dark:border-sky-300/15">
              <h3 className="font-display text-lg font-semibold tracking-tight">Engineering Contributions</h3>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {project.contributions.map((item, idx) => (
                  <div
                    key={item.title}
                    className="surface-gradient-panel rounded-md border border-blue-950/10 p-5 dark:border-sky-300/15"
                  >
                    <span className="font-mono text-xs font-semibold tabular-nums text-[#1D4ED8] dark:text-[#38BDF8]">
                      0{idx + 1}.
                    </span>
                    <h4 className="mt-1.5 font-display text-sm font-semibold text-[#0B1120] dark:text-[#F1F5F9]">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-[#475569] dark:text-slate-300">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-10 border-t border-slate-900/10 pt-8 dark:border-white/10">
            <h3 className="font-display text-lg font-semibold tracking-tight">Documentation Notes</h3>
            <div className="mt-4 space-y-6">
              {project.documentation.map((doc, idx) => (
                <div
                  key={doc.title}
                  className="grid gap-2 border-b border-slate-900/10 pb-6 last:border-b-0 md:grid-cols-12 md:gap-6 dark:border-white/10"
                >
                  <div className="md:col-span-4">
                    <span className="font-mono text-xs tabular-nums text-[#1D4ED8] dark:text-[#60A5FA]">
                      0{idx + 1}.
                    </span>{' '}
                    <span className="font-display text-sm font-semibold">{doc.title}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#475569] md:col-span-8 dark:text-slate-300">
                    {doc.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="surface-gradient-panel flex flex-wrap items-center justify-between gap-3 border-t border-blue-950/10 px-6 py-4 dark:border-sky-300/15">
          <div className="flex flex-wrap items-center gap-3">
            {actionUrl ? (
              <>
                <a
                  href={actionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gradient-primary inline-flex items-center gap-2 rounded-md px-4 py-2 text-xs font-medium text-white whitespace-nowrap"
                >
                  <span>{actionLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyUrl}
                  className="inline-flex items-center gap-2 rounded-md border border-blue-950/15 bg-white px-4 py-2 text-xs font-medium text-[#0B1120] transition-colors hover:border-[#1D4ED8] whitespace-nowrap dark:border-sky-300/20 dark:bg-[#152645] dark:text-[#F1F5F9] dark:hover:border-[#38BDF8]"
                >
                  {copiedLink ? <Check className="h-3.5 w-3.5 text-[#38BDF8]" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copiedLink ? 'Link Copied' : 'Copy Link'}</span>
                </button>
              </>
            ) : (
              <span className="font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
                Documentation sourced from original CV & Portfolio
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-md border border-blue-950/15 bg-white px-4 py-2 text-xs font-medium text-[#0B1120] transition-colors hover:border-[#1D4ED8] whitespace-nowrap dark:border-sky-300/20 dark:bg-[#152645] dark:text-[#F1F5F9] dark:hover:border-[#38BDF8]"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Print Page</span>
          </button>
        </div>
      </div>
    </div>
  );
}
