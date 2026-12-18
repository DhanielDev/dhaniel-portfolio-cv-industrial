import { useRef, useState, type MouseEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { SchematicGraphic } from './SchematicGraphic';
import { getNextImageFallback } from '../utils/imageFallback';

interface ProjectCardProps {
  project: ProjectItem;
  featured?: boolean;
  index?: number;
  onOpen: (project: ProjectItem) => void;
}

export function ProjectCard({
  project,
  featured = false,
  index = 0,
  onOpen
}: ProjectCardProps) {
  const [imgError, setImgError] = useState(false);
  const [imgSrc, setImgSrc] = useState(project.image || '');
  const cardRef = useRef<HTMLElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      style={{ animationDelay: `${Math.min(index, 8) * 55}ms` }}
      className={`spotlight-card filter-item-enter surface-gradient-card group flex flex-col overflow-hidden rounded-lg border border-blue-950/10 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#2563EB]/50 hover:shadow-[0_18px_42px_-20px_rgba(37,99,235,0.28)] dark:border-sky-300/15 dark:hover:border-sky-400/55 dark:hover:shadow-[0_22px_50px_-22px_rgba(14,165,233,0.34)] ${
        featured ? 'md:col-span-2' : ''
      }`}
    >
      <button
        type="button"
        onClick={() => onOpen(project)}
        className={`relative z-[2] flex h-full w-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] ${
          featured ? 'md:grid md:grid-cols-12' : ''
        }`}
      >
        <div
          className={`image-sheen relative w-full overflow-hidden border-b border-blue-950/10 bg-[#0D1A33] dark:border-sky-300/15 ${
            featured
              ? 'aspect-[16/10] md:col-span-4 lg:col-span-5 md:aspect-auto md:h-full md:border-b-0 md:border-r'
              : 'aspect-[16/10]'
          }`}
        >
          {imgSrc && !imgError ? (
            <img
              src={imgSrc}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              decoding="async"
              onError={() => {
                const next = getNextImageFallback(imgSrc, project.image || '');
                if (next) {
                  setImgSrc(next);
                } else {
                  setImgError(true);
                }
              }}
              className={`h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] ${
                project.imagePosition === 'top' ? 'object-top' : 'object-center'
              }`}
            />
          ) : (
            <SchematicGraphic
              type={project.schematicType}
              code={project.code}
              title={project.title}
            />
          )}
        </div>

        <div
          className={`flex flex-1 flex-col justify-between p-5 md:p-6 ${
            featured ? 'md:col-span-8 lg:col-span-7 md:p-7' : ''
          }`}
        >
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
              <span className="font-semibold text-[#1D4ED8] dark:text-[#38BDF8]">{project.code}</span>
              <span aria-hidden="true">·</span>
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{project.year}</span>
              {project.gallery && project.gallery.length > 1 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{project.gallery.length} photos</span>
                </>
              )}
              {project.videoUrl && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#0284C7] dark:text-[#38BDF8]">Video</span>
                </>
              )}
            </div>

            <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-[#0B1120] transition-colors duration-200 group-hover:text-[#1D4ED8] dark:text-[#F1F5F9] dark:group-hover:text-[#38BDF8]">
              {project.title}
            </h3>

            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#475569] dark:text-slate-300/90">
              {project.summary}
            </p>
          </div>

          <div className="mt-5 flex items-center justify-between gap-4 border-t border-blue-950/10 pt-3.5 dark:border-sky-300/15">
            <span className="truncate font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
              {project.stack.slice(0, 3).join(' · ')}
            </span>
            <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#0B1120] transition-colors duration-200 group-hover:text-[#1D4ED8] whitespace-nowrap dark:text-[#F1F5F9] dark:group-hover:text-[#60A5FA]">
              <span>Read Documentation</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </button>
    </article>
  );
}
