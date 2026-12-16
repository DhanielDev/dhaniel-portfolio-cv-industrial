import { useRef, useState, type MouseEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { SchematicGraphic } from './SchematicGraphic';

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
      className={`spotlight-card filter-item-enter group flex flex-col overflow-hidden rounded-lg border border-slate-900/10 bg-white transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#1D4ED8]/50 hover:shadow-[0_16px_40px_-20px_rgba(37,99,235,0.28)] dark:border-white/10 dark:bg-[#0E1218] dark:hover:border-[#3B82F6]/55 dark:hover:bg-[#121720] dark:hover:shadow-[0_20px_48px_-22px_rgba(59,130,246,0.35)] ${
        featured ? 'md:col-span-2' : ''
      }`}
    >
      <button
        type="button"
        onClick={() => onOpen(project)}
        className="relative z-[2] flex h-full w-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
      >
        <div
          className={`image-sheen relative w-full overflow-hidden border-b border-slate-900/10 bg-[#0B0F16] dark:border-white/10 ${
            featured ? 'aspect-[16/9] md:aspect-[21/9]' : 'aspect-[16/10]'
          }`}
        >
          {project.image && !imgError ? (
            <img
              src={project.image}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className={`h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045] ${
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

        <div className="flex flex-1 flex-col justify-between p-5 md:p-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
              <span className="text-[#1D4ED8] dark:text-[#60A5FA]">{project.code}</span>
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
            </div>

            <h3 className="mt-2.5 font-display text-xl font-semibold tracking-tight text-[#0B1120] transition-colors duration-200 group-hover:text-[#1D4ED8] dark:text-[#F1F5F9] dark:group-hover:text-[#60A5FA]">
              {project.title}
            </h3>

            <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
              {project.summary}
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between gap-4 border-t border-slate-900/10 pt-4 dark:border-white/10">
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
