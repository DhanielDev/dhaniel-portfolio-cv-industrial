import type { ProjectItem } from '../data/portfolioData';

interface SchematicGraphicProps {
  type: ProjectItem['schematicType'];
  code: string;
  title: string;
  className?: string;
}

export function SchematicGraphic({ type, code, title, className = '' }: SchematicGraphicProps) {
  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0B0F16] p-6 text-[#F1F5F9] ${className}`}
      role="img"
      aria-label={`Technical architecture diagram for ${title}`}
    >
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id={`grid-${code}`} width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#94A3B8" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${code})`} />
      </svg>

      <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3 font-mono text-xs text-slate-400">
        <span>{code}</span>
        <span>System Schematic</span>
      </div>

      <div className="relative z-10 my-auto flex items-center justify-center py-4">
        {type === 'erp' && (
          <svg viewBox="0 0 360 150" className="h-auto w-full max-w-[340px]" fill="none">
            <rect x="12" y="20" width="90" height="44" rx="4" stroke="#E2E8F0" strokeWidth="1.2" />
            <text x="57" y="46" fill="#F1F5F9" fontSize="10" fontFamily="IBM Plex Mono" textAnchor="middle">
              Git Repo
            </text>

            <rect x="135" y="20" width="90" height="44" rx="4" stroke="#3B82F6" strokeWidth="1.5" />
            <text x="180" y="46" fill="#F1F5F9" fontSize="10" fontFamily="IBM Plex Mono" textAnchor="middle">
              SOP Index
            </text>

            <rect x="258" y="20" width="90" height="44" rx="4" stroke="#E2E8F0" strokeWidth="1.2" />
            <text x="303" y="46" fill="#F1F5F9" fontSize="10" fontFamily="IBM Plex Mono" textAnchor="middle">
              Print A4
            </text>

            <rect x="74" y="96" width="92" height="36" rx="4" stroke="#64748B" strokeWidth="1" />
            <text x="120" y="118" fill="#CBD5E1" fontSize="9.5" fontFamily="IBM Plex Mono" textAnchor="middle">
              Quick Search
            </text>

            <rect x="194" y="96" width="92" height="36" rx="4" stroke="#64748B" strokeWidth="1" />
            <text x="240" y="118" fill="#CBD5E1" fontSize="9.5" fontFamily="IBM Plex Mono" textAnchor="middle">
              Rev. Archive
            </text>

            <line x1="102" y1="42" x2="135" y2="42" stroke="#3B82F6" strokeWidth="1.2" />
            <line x1="225" y1="42" x2="258" y2="42" stroke="#3B82F6" strokeWidth="1.2" />
            <line x1="180" y1="64" x2="180" y2="80" stroke="#64748B" strokeWidth="1" />
            <line x1="120" y1="80" x2="240" y2="80" stroke="#64748B" strokeWidth="1" />
            <line x1="120" y1="80" x2="120" y2="96" stroke="#64748B" strokeWidth="1" />
            <line x1="240" y1="80" x2="240" y2="96" stroke="#64748B" strokeWidth="1" />
          </svg>
        )}

        {type === 'edge' && (
          <svg viewBox="0 0 360 150" className="h-auto w-full max-w-[340px]" fill="none">
            <rect x="16" y="46" width="76" height="58" rx="4" stroke="#E2E8F0" strokeWidth="1.2" />
            <text x="54" y="79" fill="#F1F5F9" fontSize="10" fontFamily="IBM Plex Mono" textAnchor="middle">
              Sensors
            </text>
            <rect x="136" y="34" width="88" height="82" rx="4" stroke="#3B82F6" strokeWidth="1.5" />
            <text x="180" y="72" fill="#F1F5F9" fontSize="10" fontFamily="IBM Plex Mono" textAnchor="middle">
              Gateway
            </text>
            <text x="180" y="88" fill="#94A3B8" fontSize="8.5" fontFamily="IBM Plex Mono" textAnchor="middle">
              MQTT Buffer
            </text>
            <rect x="268" y="46" width="76" height="58" rx="4" stroke="#E2E8F0" strokeWidth="1.2" />
            <text x="306" y="79" fill="#F1F5F9" fontSize="10" fontFamily="IBM Plex Mono" textAnchor="middle">
              Web Panel
            </text>
            <line x1="92" y1="75" x2="136" y2="75" stroke="#3B82F6" strokeWidth="1.2" />
            <line x1="224" y1="75" x2="268" y2="75" stroke="#3B82F6" strokeWidth="1.2" />
          </svg>
        )}

        {type === 'warehouse' && (
          <svg viewBox="0 0 360 150" className="h-auto w-full max-w-[340px]" fill="none">
            {[0, 1, 2, 3].map((col) => (
              <g key={col} transform={`translate(${24 + col * 82}, 24)`}>
                <rect width="62" height="102" rx="3" stroke="#64748B" strokeWidth="1" />
                <line x1="0" y1="34" x2="62" y2="34" stroke="#64748B" strokeWidth="1" />
                <line x1="0" y1="68" x2="62" y2="68" stroke="#64748B" strokeWidth="1" />
                {col === 1 && <rect x="6" y="40" width="50" height="22" rx="2" fill="#3B82F6" fillOpacity="0.85" />}
                {col === 2 && <rect x="6" y="6" width="50" height="22" rx="2" fill="#E2E8F0" fillOpacity="0.2" />}
              </g>
            ))}
          </svg>
        )}

        {type === 'infra' && (
          <svg viewBox="0 0 360 150" className="h-auto w-full max-w-[340px]" fill="none">
            <rect x="18" y="45" width="84" height="60" rx="4" stroke="#E2E8F0" strokeWidth="1.2" />
            <text x="60" y="79" fill="#F1F5F9" fontSize="10" fontFamily="IBM Plex Mono" textAnchor="middle">
              GitHub
            </text>
            <rect x="138" y="45" width="84" height="60" rx="4" stroke="#3B82F6" strokeWidth="1.5" />
            <text x="180" y="79" fill="#F1F5F9" fontSize="10" fontFamily="IBM Plex Mono" textAnchor="middle">
              Build dist
            </text>
            <rect x="258" y="25" width="84" height="28" rx="4" stroke="#64748B" strokeWidth="1" />
            <rect x="258" y="61" width="84" height="28" rx="4" stroke="#E2E8F0" strokeWidth="1.2" />
            <rect x="258" y="97" width="84" height="28" rx="4" stroke="#64748B" strokeWidth="1" />
            <text x="300" y="79" fill="#F1F5F9" fontSize="9.5" fontFamily="IBM Plex Mono" textAnchor="middle">
              CF Edge
            </text>
            <line x1="102" y1="75" x2="138" y2="75" stroke="#3B82F6" strokeWidth="1.2" />
            <line x1="222" y1="75" x2="258" y2="75" stroke="#3B82F6" strokeWidth="1.2" />
            <line x1="240" y1="39" x2="240" y2="111" stroke="#64748B" strokeWidth="1" />
            <line x1="240" y1="39" x2="258" y2="39" stroke="#64748B" strokeWidth="1" />
            <line x1="240" y1="111" x2="258" y2="111" stroke="#64748B" strokeWidth="1" />
          </svg>
        )}

        {type === 'cnc' && (
          <svg viewBox="0 0 360 150" className="h-auto w-full max-w-[340px]" fill="none">
            <rect x="85" y="28" width="190" height="94" rx="4" stroke="#E2E8F0" strokeWidth="1.3" />
            <circle cx="180" cy="75" r="26" stroke="#3B82F6" strokeWidth="1.5" />
            <circle cx="105" cy="48" r="6" stroke="#64748B" strokeWidth="1" />
            <circle cx="255" cy="48" r="6" stroke="#64748B" strokeWidth="1" />
            <circle cx="105" cy="102" r="6" stroke="#64748B" strokeWidth="1" />
            <circle cx="255" cy="102" r="6" stroke="#64748B" strokeWidth="1" />
            <line x1="85" y1="16" x2="275" y2="16" stroke="#64748B" strokeWidth="0.9" />
            <text x="180" y="13" fill="#94A3B8" fontSize="9" fontFamily="IBM Plex Mono" textAnchor="middle">
              120.00 mm ±0.02
            </text>
          </svg>
        )}
      </div>

      <div className="relative z-10 border-t border-white/10 pt-3 text-sm font-medium text-slate-300">
        {title}
      </div>
    </div>
  );
}
