import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Eye,
  FileDown,
  Menu,
  Moon,
  Printer,
  Sun,
  X
} from 'lucide-react';
import {
  DEFAULT_PORTFOLIO_DATA,
  type CertificationItem,
  type ProjectCategory,
  type ProjectItem
} from './data/portfolioData';
import { ProjectCard } from './components/ProjectCard';
import { ProjectDocModal } from './components/ProjectDocModal';
import { CertificatePreviewModal } from './components/CertificatePreviewModal';
import { ContactModal } from './components/ContactModal';
import {
  AnimatedMetricValue,
  Reveal,
  ScrollProgressBar
} from './components/MotionPrimitives';
import { downloadWebCvPdf } from './utils/downloadCvPdf';
import { getNextImageFallback } from './utils/imageFallback';
import { LiteYouTubePlayer, extractYouTubeId } from './components/LiteYouTubePlayer';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Robotics & AUV',
  'Automation & ESD',
  'Web Systems',
  'Electrical & PCB'
];

const THEME_KEY = 'robotics_portfolio_theme_v2';

export default function App() {
  const store = DEFAULT_PORTFOLIO_DATA;
  const [isDark, setIsDark] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [viewMode, setViewMode] = useState<'grid' | 'index'>('grid');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [heroImgError, setHeroImgError] = useState(false);
  const [heroImgSrc, setHeroImgSrc] = useState(store.profile.heroImage);
  const [cvPhotoError, setCvPhotoError] = useState(false);
  const [cvPhotoSrc, setCvPhotoSrc] = useState(store.profile.formalPhoto);
  const [generatingPdf, setGeneratingPdf] = useState(false);

  useEffect(() => {
    try {
      const savedTheme = window.localStorage.getItem(THEME_KEY);
      if (savedTheme === 'light') {
        setIsDark(false);
        document.documentElement.classList.remove('dark');
      } else {
        setIsDark(true);
        document.documentElement.classList.add('dark');
      }
    } catch {
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      try {
        window.localStorage.setItem(THEME_KEY, next ? 'dark' : 'light');
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const handleDownloadWebCv = async () => {
    if (generatingPdf) return;
    setGeneratingPdf(true);
    try {
      await downloadWebCvPdf(store);
    } finally {
      setGeneratingPdf(false);
    }
  };

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return store.projects;
    return store.projects.filter((item) => item.category === selectedCategory);
  }, [selectedCategory, store.projects]);

  const {
    profile,
    experiences,
    organizations,
    publications,
    education,
    certifications,
    languages,
    videos
  } = store;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F4F8FF] via-[#EBF2FC] to-[#F5F9FF] text-[#0B1120] transition-colors duration-200 dark:bg-gradient-to-b dark:from-[#0B1528] dark:via-[#101F3B] dark:to-[#0A1429] dark:text-[#F1F5F9]">
      {/* TOP BAR CONTRACT: strictly 3 zones separated by gap-8 */}
      <header className="no-print sticky top-0 z-40 border-b border-blue-950/10 bg-[#F4F8FF]/85 backdrop-blur-md dark:border-sky-300/15 dark:bg-[#0B1528]/85">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-6 md:px-10">
          {/* Zone 1: Single wordmark text element */}
          <a
            href="#home"
            className="font-display text-lg font-semibold tracking-tight text-[#0B1120] whitespace-nowrap shrink-0 dark:text-[#F1F5F9]"
          >
            {profile.wordmark}
          </a>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 text-sm font-medium text-[#475569] md:flex dark:text-[#94A3B8]"
          >
            <a
              href="#about"
              className="nav-link-underline whitespace-nowrap shrink-0 transition-colors hover:text-[#0B1120] dark:hover:text-white"
            >
              About
            </a>
            <a
              href="#portfolio"
              className="nav-link-underline whitespace-nowrap shrink-0 transition-colors hover:text-[#0B1120] dark:hover:text-white"
            >
              Portfolio
            </a>
            <a
              href="#education"
              className="nav-link-underline whitespace-nowrap shrink-0 transition-colors hover:text-[#0B1120] dark:hover:text-white"
            >
              Education
            </a>
            <a
              href="#publications"
              className="nav-link-underline whitespace-nowrap shrink-0 transition-colors hover:text-[#0B1120] dark:hover:text-white"
            >
              Publications
            </a>
            <a
              href="#cv"
              className="nav-link-underline whitespace-nowrap shrink-0 transition-colors hover:text-[#0B1120] dark:hover:text-white"
            >
              CV
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setContactOpen(true)}
              className="btn-tactile btn-gradient-primary rounded-md px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0"
            >
              Contact
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="flex h-10 w-10 items-center justify-center rounded-md border border-blue-950/15 md:hidden dark:border-sky-300/20"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Nav */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-blue-950/10 bg-white/95 px-6 py-4 md:hidden dark:border-sky-300/15 dark:bg-[#101E38]/95"
          >
            <div className="flex flex-col divide-y divide-slate-900/10 dark:divide-white/10">
              {[
                ['#about', 'About'],
                ['#portfolio', 'Portfolio'],
                ['#education', 'Education'],
                ['#publications', 'Publications'],
                ['#cv', 'CV']
              ].map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3 text-sm font-medium text-[#0B1120] dark:text-[#F1F5F9]"
                >
                  {label}
                </a>
              ))}
            </div>
          </nav>
        )}
        <ScrollProgressBar />
      </header>

      <main id="home">
        {/* HERO SPLIT SECTION */}
        <section className="no-print section-slide-hero relative overflow-hidden precision-grid-bg border-b border-blue-950/10 dark:border-sky-300/15">
          <div aria-hidden="true" className="hero-ambient-glow pointer-events-none absolute inset-0" />
          <div className="relative mx-auto max-w-[1280px] px-6 py-12 md:px-10 md:py-16 lg:py-20">
            <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
              {/* Left Typographic Anchor */}
              <div className="flex flex-col justify-between lg:col-span-7">
                <div>
                  <p className="hero-enter font-mono text-xs font-semibold tracking-wide text-gradient-accent">
                    {profile.roleTitle} · {profile.location}
                  </p>

                  <h1 className="hero-enter hero-delay-1 text-gradient-hero mt-4 max-w-2xl font-display text-[clamp(2.4rem,4.8vw,4rem)] font-semibold leading-[1.04] tracking-tight">
                    {profile.headline}
                  </h1>

                  <p className="hero-enter hero-delay-2 mt-5 max-w-xl text-base leading-relaxed text-[#475569] dark:text-slate-300">
                    {profile.introParagraph}
                  </p>

                  <dl className="hero-enter hero-delay-3 mt-7 grid max-w-xl grid-cols-1 gap-x-6 gap-y-4 border-t border-blue-950/10 pt-6 sm:grid-cols-2 dark:border-sky-300/15">
                    <div>
                      <dt className="font-mono text-xs text-[#475569] dark:text-[#94A3B8]">Education</dt>
                      <dd className="mt-0.5 text-sm font-medium text-[#0B1120] dark:text-[#F1F5F9]">
                        Politeknik Negeri Batam · D4 Robotics
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-xs text-[#475569] dark:text-[#94A3B8]">Status</dt>
                      <dd className="mt-0.5 text-sm font-medium text-[#0B1120] dark:text-[#F1F5F9]">
                        Fresh Graduate · GPA 3.77 / 4.00
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-xs text-[#475569] dark:text-[#94A3B8]">Email</dt>
                      <dd className="mt-0.5 font-mono text-xs font-medium text-[#0B1120] dark:text-[#F1F5F9]">
                        <a
                          href={`mailto:${profile.email}`}
                          className="transition-colors hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]"
                        >
                          {profile.email}
                        </a>
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-xs text-[#475569] dark:text-[#94A3B8]">Phone / WhatsApp</dt>
                      <dd className="mt-0.5 font-mono text-xs font-medium tabular-nums text-[#0B1120] dark:text-[#F1F5F9]">
                        <a
                          href={profile.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="transition-colors hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]"
                        >
                          {profile.phone}
                        </a>
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="hero-enter hero-delay-4 mt-8 flex flex-wrap items-center gap-5">
                  <a
                    href="#portfolio"
                    className="btn-tactile btn-gradient-primary group inline-flex min-h-[44px] items-center gap-2 rounded-md px-6 py-3 text-sm font-semibold text-white whitespace-nowrap"
                  >
                    <span>View Portfolio</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                  <button
                    type="button"
                    onClick={handleDownloadWebCv}
                    disabled={generatingPdf}
                    className="inline-flex min-h-[44px] items-center gap-2 border-b border-blue-950/30 px-1 py-2 text-sm font-medium text-[#0B1120] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8] disabled:opacity-60 whitespace-nowrap dark:border-sky-300/30 dark:text-[#F1F5F9] dark:hover:border-[#38BDF8] dark:hover:text-[#38BDF8]"
                  >
                    <FileDown className="h-4 w-4" />
                    <span>{generatingPdf ? 'Generating PDF…' : 'Download CV (PDF)'}</span>
                  </button>
                </div>
              </div>

              {/* Right Portrait Plate (Pure Image) */}
              <div className="flex items-center justify-center lg:col-span-5 lg:justify-end">
                <div className="hero-portrait-enter relative aspect-[3/4] w-full max-w-[380px] overflow-hidden rounded-lg border border-blue-950/15 bg-[#0D1A33] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 dark:border-sky-300/20 dark:shadow-[0_24px_64px_-28px_rgba(14,165,233,0.38)]">
                  {!heroImgError ? (
                    <img
                      src={heroImgSrc}
                      alt={profile.fullName}
                      referrerPolicy="no-referrer"
                      onError={() => {
                        const next = getNextImageFallback(heroImgSrc, profile.heroImage);
                        if (next) {
                          setHeroImgSrc(next);
                        } else {
                          setHeroImgError(true);
                        }
                      }}
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-[#0D1A33] p-8 text-center text-[#F1F5F9]">
                      <span className="font-display text-3xl font-semibold">{profile.fullName}</span>
                      <span className="mt-2 font-mono text-xs text-slate-400">{profile.roleTitle}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column KPI Row Below Split */}
            <div className="hero-enter hero-delay-5 surface-gradient-card mt-10 grid grid-cols-2 overflow-hidden rounded-lg border border-blue-950/10 backdrop-blur-sm lg:grid-cols-4 dark:border-sky-300/15">
              {profile.metrics.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={`p-5 transition-colors duration-200 hover:bg-blue-50/70 md:p-6 dark:hover:bg-sky-400/10 ${
                    idx % 2 === 1 ? 'border-l border-blue-950/10 dark:border-sky-300/15' : ''
                  } ${
                    idx >= 2 ? 'border-t border-blue-950/10 lg:border-t-0 dark:border-sky-300/15' : ''
                  } ${idx === 2 ? 'lg:border-l lg:border-blue-950/10 dark:lg:border-sky-300/15' : ''}`}
                >
                  <p className="font-display text-3xl font-semibold tabular-nums tracking-tight text-gradient-accent">
                    <AnimatedMetricValue value={metric.value} />
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#0B1120] dark:text-[#F1F5F9]">
                    {metric.label}
                  </p>
                  <p className="mt-0.5 text-xs text-[#475569] dark:text-[#94A3B8]">{metric.unit}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WORKSPACE UTILITY TOOLBAR */}
        <section
          aria-label="Portfolio management tools"
          className="no-print surface-gradient-panel border-b border-blue-950/10 dark:border-sky-300/15"
        >
          <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3 px-6 py-3 md:px-10">
            <p className="font-mono text-xs text-[#475569] dark:text-slate-300">
              Politeknik Negeri Batam · {profile.availability}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleDownloadWebCv}
                disabled={generatingPdf}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-blue-950/15 bg-white/90 px-3 py-1.5 text-xs font-medium text-[#0B1120] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8] disabled:opacity-60 whitespace-nowrap dark:border-sky-300/20 dark:bg-[#152645] dark:text-[#F1F5F9] dark:hover:border-[#38BDF8] dark:hover:text-[#38BDF8]"
              >
                <FileDown className="h-3.5 w-3.5" />
                <span>{generatingPdf ? 'Generating…' : 'Download CV PDF'}</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-blue-950/15 bg-white/90 px-3 py-1.5 text-xs font-medium text-[#0B1120] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8] whitespace-nowrap dark:border-sky-300/20 dark:bg-[#152645] dark:text-[#F1F5F9] dark:hover:border-[#38BDF8] dark:hover:text-[#38BDF8]"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Print CV PDF</span>
              </button>
              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-blue-950/15 bg-white/90 px-3 py-1.5 text-xs font-medium text-[#0B1120] transition-colors hover:border-[#0B1120] whitespace-nowrap dark:border-sky-300/20 dark:bg-[#152645] dark:text-[#F1F5F9] dark:hover:border-sky-300/45"
                aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              >
                {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
                <span>{isDark ? 'Light' : 'Dark'}</span>
              </button>
            </div>
          </div>
        </section>

        {/* MARQUEE DIVIDER RIBBON */}
        <div
          aria-hidden="true"
          className="no-print overflow-hidden border-b border-blue-950/15 bg-gradient-to-r from-[#0F2142] via-[#15305E] to-[#0E254B] py-2.5 text-slate-100 dark:border-sky-300/15"
        >
          <div className="marquee-track font-mono text-xs tracking-wide">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-10 pr-10">
                <span>Underwater Robotics (AUV &amp; ROV)</span>
                <span className="text-[#38BDF8]">·</span>
                <span>Control Systems &amp; PID</span>
                <span className="text-[#38BDF8]">·</span>
                <span>ESD Monitoring &amp; Automation</span>
                <span className="text-[#38BDF8]">·</span>
                <span>Digital Work Instruction (DWI)</span>
                <span className="text-[#38BDF8]">·</span>
                <span>SolidWorks &amp; KiCad PCB</span>
                <span className="text-[#38BDF8]">·</span>
                <span>IJECE Publication 2026</span>
                <span className="text-[#38BDF8]">·</span>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 1: ABOUT ME */}
        <section
          id="about"
          className="no-print section-slide-about border-b border-indigo-950/10 py-16 md:py-24 dark:border-indigo-300/15"
        >
          <div className="mx-auto max-w-[1280px] px-6 md:px-10">
            <div className="grid gap-10 lg:grid-cols-12">
              <Reveal className="lg:col-span-4">
                <p className="font-mono text-xs font-semibold text-gradient-accent">01. About Me</p>
                <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight md:text-4xl">
                  Profile &amp; Engineering Approach
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
                  {profile.aboutSummary}
                </p>
              </Reveal>

              <div className="lg:col-span-8">
                {/* 2x2 Scannable Experience & Domain Cards (Replaces dense wall of paragraphs) */}
                <div className="grid gap-4 sm:grid-cols-2">
                  {profile.aboutHighlights.map((item, idx) => (
                    <Reveal
                      key={item.title}
                      delay={Math.min((idx % 2) + 1, 3) as 1 | 2 | 3}
                      className="surface-gradient-card flex flex-col justify-between rounded-lg border border-blue-950/10 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#2563EB]/45 dark:border-sky-300/15 dark:hover:border-sky-400/50"
                    >
                      <div>
                        <p className="font-mono text-xs font-semibold text-[#1D4ED8] dark:text-[#38BDF8]">
                          {item.tag}
                        </p>
                        <h3 className="mt-1.5 font-display text-lg font-semibold tracking-tight text-[#0B1120] dark:text-[#F1F5F9]">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
                          {item.summary}
                        </p>
                      </div>
                    </Reveal>
                  ))}
                </div>

                {/* 3 Horizontal Core Engineering Pillars */}
                <div className="mt-6 grid gap-4 md:grid-cols-3">
                  {profile.principles.map((p, idx) => (
                    <Reveal
                      key={p.index}
                      delay={Math.min(idx + 1, 3) as 1 | 2 | 3}
                      className="surface-gradient-panel rounded-lg border border-blue-950/10 p-5 transition-colors duration-200 hover:border-[#2563EB]/40 dark:border-sky-300/15 dark:hover:border-sky-400/45"
                    >
                      <span className="font-mono text-xs font-semibold tabular-nums text-[#1D4ED8] dark:text-[#38BDF8]">
                        {p.index}.
                      </span>
                      <h3 className="mt-1.5 font-display text-base font-semibold tracking-tight text-[#0B1120] dark:text-[#F1F5F9]">
                        {p.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#475569] dark:text-slate-300">
                        {p.detail}
                      </p>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: PORTFOLIO & CASE STUDIES */}
        <section
          id="portfolio"
          className="no-print section-slide-portfolio border-b border-blue-950/10 py-16 md:py-24 dark:border-sky-300/15"
        >
          <div className="mx-auto max-w-[1280px] px-6 md:px-10">
            <Reveal className="flex flex-col justify-between gap-6 border-b border-blue-950/10 pb-8 lg:flex-row lg:items-end dark:border-sky-300/15">
              <div>
                <p className="font-mono text-xs font-semibold text-gradient-accent">02. Portfolio &amp; Case Studies</p>
                <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight md:text-4xl">
                  Selected Projects &amp; Documentation
                </h2>
                <p className="mt-2 max-w-xl text-sm text-[#475569] dark:text-[#94A3B8]">
                  Select any project to inspect its photo gallery, technical specifications, system architecture, and engineering documentation.
                </p>
              </div>

              {/* View Mode Toggle */}
              <div className="surface-gradient-card flex items-center gap-1 self-start rounded-md border border-blue-950/10 p-1 lg:self-auto dark:border-sky-300/15">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`rounded-sm px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    viewMode === 'grid'
                      ? 'btn-gradient-primary text-white'
                      : 'text-[#475569] hover:text-[#0B1120] dark:text-[#94A3B8] dark:hover:text-white'
                  }`}
                >
                  Grid View
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('index')}
                  className={`rounded-sm px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    viewMode === 'index'
                      ? 'btn-gradient-primary text-white'
                      : 'text-[#475569] hover:text-[#0B1120] dark:text-[#94A3B8] dark:hover:text-white'
                  }`}
                >
                  Index Table
                </button>
              </div>
            </Reveal>

            {/* Category Filter Bar */}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`min-h-[38px] rounded-md border px-4 py-2 text-xs font-medium transition-all whitespace-nowrap ${
                      active
                        ? 'btn-gradient-primary border-transparent text-white'
                        : 'surface-gradient-card border-blue-950/10 text-[#475569] hover:border-[#2563EB]/50 hover:text-[#0B1120] dark:border-sky-300/15 dark:text-slate-300 dark:hover:border-sky-400/50 dark:hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Grid View */}
            {viewMode === 'grid' ? (
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                {filteredProjects.map((project, index) => (
                  <ProjectCard
                    key={`${selectedCategory}-${project.id}`}
                    project={project}
                    featured={selectedCategory === 'All' && index === 0}
                    index={index}
                    onOpen={setActiveProject}
                  />
                ))}
              </div>
            ) : (
              <div className="surface-gradient-card mt-8 overflow-x-auto rounded-lg border border-blue-950/10 dark:border-sky-300/15">
                <table className="w-full min-w-[700px] text-left text-sm">
                  <thead className="surface-gradient-panel border-b border-blue-950/10 font-mono text-xs text-[#475569] dark:border-sky-300/15 dark:text-slate-300">
                    <tr>
                      <th className="px-4 py-3 font-medium">Code</th>
                      <th className="px-4 py-3 font-medium">Project Title</th>
                      <th className="px-4 py-3 font-medium">Category</th>
                      <th className="px-4 py-3 font-medium">Year</th>
                      <th className="px-4 py-3 font-medium">Core Stack</th>
                      <th className="px-4 py-3 text-right font-medium">Docs</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-blue-950/10 dark:divide-sky-300/10">
                    {filteredProjects.map((project) => (
                      <tr
                        key={project.id}
                        className="transition-colors hover:bg-blue-50/70 dark:hover:bg-sky-400/10"
                      >
                        <td className="px-4 py-4 font-mono text-xs font-semibold tabular-nums text-[#1D4ED8] dark:text-[#38BDF8]">
                          {project.code}
                        </td>
                        <td className="px-4 py-4 font-semibold">{project.title}</td>
                        <td className="px-4 py-4 text-xs text-[#475569] dark:text-[#94A3B8]">
                          {project.category}
                        </td>
                        <td className="px-4 py-4 font-mono text-xs tabular-nums">{project.year}</td>
                        <td className="px-4 py-4 font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
                          {project.stack.slice(0, 3).join(' · ')}
                        </td>
                        <td className="px-4 py-4 text-right">
                          <button
                            type="button"
                            onClick={() => setActiveProject(project)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B1120] underline underline-offset-4 transition-colors hover:text-[#1D4ED8] whitespace-nowrap dark:text-[#F1F5F9] dark:hover:text-[#38BDF8]"
                          >
                            <span>Open</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Video Demonstrations & Field Trials (Zero-Lag Click-to-Play) */}
            {videos && videos.length > 0 && (
              <div className="mt-16 border-t border-blue-950/10 pt-12 dark:border-sky-300/15">
                <Reveal className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
                  <div>
                    <p className="font-mono text-xs font-semibold text-gradient-accent">
                      Field Trials &amp; Robotics Reels
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-semibold tracking-tight md:text-3xl">
                      Project Video Demonstrations
                    </h3>
                  </div>
                  <p className="max-w-md text-xs leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                    Select any video thumbnail to load and play the competition trial or lab demonstration directly on the page.
                  </p>
                </Reveal>

                <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {videos.map((vid, idx) => {
                    const ytId = extractYouTubeId(vid.youtubeUrl);
                    return (
                      <Reveal
                        key={vid.id}
                        as="article"
                        delay={Math.min((idx % 3) + 1, 3) as 1 | 2 | 3}
                        className="surface-gradient-card flex flex-col overflow-hidden rounded-lg border border-blue-950/10 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/45 dark:border-sky-300/15 dark:hover:border-sky-400/50"
                      >
                        <div className="border-b border-blue-950/10 dark:border-sky-300/15">
                          <LiteYouTubePlayer
                            videoId={ytId}
                            title={vid.title}
                            fallbackImage={vid.fallbackImage}
                          />
                        </div>
                        <div className="flex flex-1 flex-col justify-between p-5">
                          <div>
                            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
                              <span className="font-semibold text-[#1D4ED8] dark:text-[#38BDF8]">{vid.code}</span>
                              <span aria-hidden="true">·</span>
                              <span>{vid.category}</span>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums">{vid.year}</span>
                            </div>
                            <h4 className="mt-2 font-display text-lg font-semibold tracking-tight text-[#0B1120] dark:text-[#F1F5F9]">
                              {vid.title}
                            </h4>
                          </div>
                          <div className="mt-4 flex items-center justify-end border-t border-blue-950/10 pt-3 dark:border-sky-300/15">
                            <a
                              href={vid.youtubeUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B1120] transition-colors hover:text-[#1D4ED8] whitespace-nowrap dark:text-[#F1F5F9] dark:hover:text-[#38BDF8]"
                            >
                              <span>Watch on YouTube</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                          </div>
                        </div>
                      </Reveal>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* SECTION 3: EDUCATIONAL BACKGROUND, ORGANIZATIONS & CERTIFICATIONS */}
        <section
          id="education"
          className="no-print section-slide-education border-b border-blue-950/10 py-16 md:py-24 dark:border-sky-300/15"
        >
          <div className="mx-auto max-w-[1280px] px-6 md:px-10">
            <Reveal className="flex flex-col justify-between gap-4 border-b border-blue-950/10 pb-8 md:flex-row md:items-end dark:border-sky-300/15">
              <div>
                <p className="font-mono text-xs font-semibold text-gradient-accent">03. Academic &amp; Qualifications</p>
                <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight md:text-4xl">
                  Educational Background
                </h2>
              </div>
            </Reveal>

            {/* Formal Education */}
            <div className="mt-10 space-y-6">
              {education.map((edu, index) => {
                const hasDetails = Boolean(
                  edu.thesis || edu.coursework.length > 0 || edu.achievements.length > 0
                );
                return (
                  <Reveal
                    key={edu.id}
                    as="article"
                    delay={Math.min(index, 3) as 0 | 1 | 2 | 3}
                    className={`surface-gradient-card rounded-lg border border-blue-950/10 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#2563EB]/45 md:p-8 dark:border-sky-300/15 dark:hover:border-sky-400/50 ${
                      hasDetails ? 'grid gap-6 md:grid-cols-12' : 'flex flex-col justify-between gap-3 md:flex-row md:items-center'
                    }`}
                  >
                    <div className={hasDetails ? 'md:col-span-4' : ''}>
                      <p className="font-mono text-xs font-semibold tabular-nums text-[#1D4ED8] dark:text-[#38BDF8]">
                        0{index + 1}. · {edu.period}
                      </p>
                      <h3 className="mt-2 font-display text-xl font-semibold tracking-tight">
                        {edu.field ? `${edu.degree} — ${edu.field}` : edu.degree}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#475569] dark:text-slate-300">
                        {edu.institution}
                      </p>
                      {hasDetails && (
                        <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
                          <span>{edu.location}</span>
                          {edu.gpa && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums font-semibold text-[#0B1120] dark:text-[#F1F5F9]">
                                {edu.gpa}
                              </span>
                            </>
                          )}
                        </div>
                      )}
                    </div>

                    {!hasDetails && (
                      <div className="font-mono text-xs text-[#475569] md:text-right dark:text-[#94A3B8]">
                        <span>{edu.location}</span>
                      </div>
                    )}

                    {hasDetails && (
                      <div className="space-y-5 border-t border-blue-950/10 pt-5 md:col-span-8 md:border-l md:border-t-0 md:pl-8 md:pt-0 dark:border-sky-300/15">
                        {edu.thesis && (
                          <div>
                            <p className="font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
                              Focus / Capstone Research
                            </p>
                            <p className="mt-1 text-sm font-medium leading-relaxed text-[#0B1120] dark:text-[#F1F5F9]">
                              {edu.thesis}
                            </p>
                          </div>
                        )}

                        {edu.coursework.length > 0 && (
                          <div>
                            <p className="font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
                              Key Coursework &amp; Competencies
                            </p>
                            <p className="mt-1.5 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
                              {edu.coursework.join(' · ')}
                            </p>
                          </div>
                        )}

                        {edu.achievements.length > 0 && (
                          <div>
                            <p className="font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
                              Key Achievements
                            </p>
                            <ul className="mt-1.5 space-y-1.5 text-sm text-[#475569] dark:text-slate-300">
                              {edu.achievements.map((ach) => (
                                <li key={ach} className="flex items-start gap-2.5">
                                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8]" />
                                  <span>{ach}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}
                  </Reveal>
                );
              })}
            </div>

            {/* Organizational Experience */}
            {organizations.length > 0 && (
              <div className="mt-14">
                <Reveal>
                  <h3 className="font-display text-2xl font-semibold tracking-tight">Organizational Experience</h3>
                </Reveal>
                <div className="mt-4 grid gap-4 md:grid-cols-3">
                  {organizations.map((org, idx) => (
                    <Reveal
                      key={org.id}
                      delay={Math.min(idx + 1, 3) as 1 | 2 | 3}
                      className="surface-gradient-card flex flex-col rounded-lg border border-blue-950/10 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#2563EB]/45 dark:border-sky-300/15 dark:hover:border-sky-400/50"
                    >
                      <p className="font-mono text-xs font-semibold tabular-nums text-[#1D4ED8] dark:text-[#38BDF8]">{org.period}</p>
                      <h4 className="mt-2 font-display text-base font-semibold tracking-tight">{org.name}</h4>
                      <p className="mt-0.5 text-xs font-medium text-[#475569] dark:text-slate-300">
                        {org.role} · {org.division}
                      </p>
                      <p className="mt-3 text-xs leading-relaxed text-[#475569] dark:text-slate-300/90">
                        {org.description}
                      </p>
                    </Reveal>
                  ))}
                </div>
              </div>
            )}

            {/* Certifications Table (clickable preview) */}
            <Reveal className="mt-14">
              <div className="flex flex-col justify-between gap-2 md:flex-row md:items-end">
                <h3 className="font-display text-2xl font-semibold tracking-tight">Certifications &amp; Awards</h3>
                <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
                  Click View on any row to inspect the original scanned certificate.
                </p>
              </div>
              <div className="surface-gradient-card mt-4 overflow-x-auto rounded-lg border border-blue-950/10 dark:border-sky-300/15">
                <table className="w-full min-w-[680px] text-left text-sm">
                  <thead className="surface-gradient-panel border-b border-blue-950/10 font-mono text-xs text-[#475569] dark:border-sky-300/15 dark:text-slate-300">
                    <tr>
                      <th className="px-4 py-3 font-medium">Date</th>
                      <th className="px-4 py-3 font-medium">Credential Title</th>
                      <th className="px-4 py-3 font-medium">Issuer</th>
                      <th className="px-4 py-3 font-medium">Reference</th>
                      <th className="px-4 py-3 text-right font-medium">File</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-blue-950/10 dark:divide-sky-300/10">
                    {certifications.map((cert) => (
                      <tr key={cert.id} className="transition-colors hover:bg-blue-50/70 dark:hover:bg-sky-400/10">
                        <td className="px-4 py-3.5 font-mono text-xs tabular-nums whitespace-nowrap">
                          {cert.dateLabel}
                        </td>
                        <td className="px-4 py-3.5 font-semibold">{cert.title}</td>
                        <td className="px-4 py-3.5 text-xs text-[#475569] dark:text-[#94A3B8]">
                          {cert.issuer}
                        </td>
                        <td className="px-4 py-3.5 font-mono text-xs tabular-nums text-[#475569] dark:text-[#94A3B8]">
                          {cert.credentialId}
                        </td>
                        <td className="px-4 py-3.5 text-right">
                          {cert.image ? (
                            <button
                              type="button"
                              onClick={() => setActiveCert(cert)}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B1120] underline underline-offset-4 transition-colors hover:text-[#1D4ED8] whitespace-nowrap dark:text-[#F1F5F9] dark:hover:text-[#38BDF8]"
                            >
                              <Eye className="h-3.5 w-3.5" />
                              <span>View</span>
                            </button>
                          ) : (
                            <span className="font-mono text-xs text-slate-400">—</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
          </div>
        </section>

        {/* SECTION 4: SCIENTIFIC PUBLICATIONS (STANDALONE) */}
        {publications.length > 0 && (
          <section
            id="publications"
            className="no-print section-slide-publications border-b border-slate-900/10 py-16 md:py-24 dark:border-white/10"
          >
            <div className="mx-auto max-w-[1280px] px-6 md:px-10">
              <Reveal className="border-b border-blue-950/10 pb-8 dark:border-sky-300/15">
                <p className="font-mono text-xs font-semibold text-gradient-accent">04. Research &amp; Journal</p>
                <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight md:text-4xl">
                  Scientific Publications
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-[#475569] dark:text-[#94A3B8]">
                  Peer-reviewed journal articles covering control systems and sensor integration for Autonomous Underwater Vehicles (AUV).
                </p>
              </Reveal>

              <div className="mt-10 space-y-6">
                {publications.map((pub) => (
                  <Reveal
                    key={pub.id}
                    as="article"
                    delay={1}
                    className="surface-gradient-card rounded-lg border border-blue-950/10 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#2563EB]/45 md:p-8 dark:border-sky-300/15 dark:hover:border-sky-400/50"
                  >
                    <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                      <div className="max-w-3xl">
                        <p className="font-mono text-xs font-semibold text-[#1D4ED8] dark:text-[#38BDF8]">
                          {pub.journal} · {pub.volume}
                        </p>
                        <h3 className="mt-2 font-display text-xl font-semibold tracking-tight md:text-2xl">
                          {pub.title}
                        </h3>
                        <p className="mt-2 text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
                          Authors: {pub.authors}
                        </p>
                      </div>
                      <a
                        href={pub.doiUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-tactile btn-gradient-primary group inline-flex shrink-0 items-center gap-1.5 self-start rounded-md px-4 py-2.5 text-xs font-medium text-white whitespace-nowrap"
                      >
                        <span>Open Journal DOI</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    </div>
                    <p className="mt-5 line-clamp-3 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
                      {pub.summary}
                    </p>
                    <ul className="mt-5 grid gap-3 text-xs text-[#475569] md:grid-cols-3 dark:text-slate-300">
                      {pub.highlights.map((h) => (
                        <li
                          key={h}
                          className="surface-gradient-panel rounded-md border border-blue-950/10 p-3.5 dark:border-sky-300/15"
                        >
                          {h}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* SECTION 5: CURRICULUM VITAE (EXACT MATCH TO ATTACHED CV PDF) */}
        <section id="cv" className="section-slide-cv py-16 md:py-24">
          <div className="mx-auto max-w-[1280px] px-6 md:px-10">
            <div className="no-print flex flex-col justify-between gap-4 pb-8 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-xs text-[#1D4ED8] dark:text-[#60A5FA]">05. Curriculum Vitae</p>
                <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight md:text-4xl">
                  Printable A4 CV Sheet
                </h2>
                <p className="mt-2 text-sm text-[#475569] dark:text-[#94A3B8]">
                  Generated directly from this web CV layout. Download directly as A4 PDF or use browser print.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 self-start md:self-auto">
                <button
                  type="button"
                  onClick={handleDownloadWebCv}
                  disabled={generatingPdf}
                  className="btn-tactile inline-flex min-h-[42px] items-center gap-2 rounded-md border border-slate-900/15 bg-white px-4 py-2.5 text-xs font-medium text-[#0B1120] hover:border-[#1D4ED8] hover:text-[#1D4ED8] disabled:opacity-60 whitespace-nowrap dark:border-white/15 dark:bg-[#141923] dark:text-[#F1F5F9] dark:hover:border-[#3B82F6] dark:hover:text-[#60A5FA]"
                >
                  <FileDown className="h-4 w-4" />
                  <span>{generatingPdf ? 'Generating PDF…' : 'Download CV PDF'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="btn-tactile inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#2563EB] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#1D4ED8] whitespace-nowrap dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
                >
                  <Printer className="h-4 w-4" />
                  <span>Print / Save PDF</span>
                </button>
              </div>
            </div>

            {/* A4 Document Sheet (matches attached CV PDF structure) */}
            <Reveal className="print-cv-sheet mx-auto max-w-[920px] rounded-lg border border-slate-900/15 bg-white p-6 text-[#0B1120] md:p-12 dark:border-white/15 dark:bg-[#0E1218] dark:text-[#F1F5F9]">
              {/* CV Header */}
              <div className="print-break-avoid flex flex-col items-center gap-5 border-b border-slate-900/15 pb-6 text-center dark:border-white/15">
                {!cvPhotoError && cvPhotoSrc && (
                  <div className="h-24 w-20 overflow-hidden rounded-md border border-slate-900/15 bg-[#1D4ED8] dark:border-white/20">
                    <img
                      src={cvPhotoSrc}
                      alt={`Formal portrait of ${profile.fullName}`}
                      onError={() => {
                        const next = getNextImageFallback(cvPhotoSrc, profile.formalPhoto);
                        if (next) {
                          setCvPhotoSrc(next);
                        } else {
                          setCvPhotoError(true);
                        }
                      }}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                )}
                <div>
                  <h3 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
                    {profile.fullName}
                  </h3>
                  <div className="mt-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs text-[#475569] dark:text-slate-300">
                    <span>Batam, Riau Islands</span>
                    <span aria-hidden="true">|</span>
                    <a
                      href={profile.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tabular-nums transition-colors hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]"
                    >
                      {profile.phone}
                    </a>
                    <span aria-hidden="true">|</span>
                    <a
                      href={`mailto:${profile.email}`}
                      className="transition-colors hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]"
                    >
                      {profile.email}
                    </a>
                  </div>
                  <div className="mt-1 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs text-[#475569] dark:text-slate-300">
                    <a
                      href={profile.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-2 transition-colors hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]"
                    >
                      https://www.instagram.com/dhanielbenywardhanaa_
                    </a>
                    <span aria-hidden="true">|</span>
                    <a
                      href={profile.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-2 transition-colors hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]"
                    >
                      www.linkedin.com/in/dhanielbenywardhana
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-8 space-y-8 text-sm">
                {/* 1. PROFILE */}
                <div className="print-break-avoid">
                  <h4 className="border-b border-[#0B1120] pb-1.5 font-display text-sm font-semibold uppercase tracking-[0.12em] text-[#0B1120] dark:border-white/30 dark:text-[#F1F5F9]">
                    Profile
                  </h4>
                  <div className="mt-3.5 space-y-3 leading-relaxed text-[#334155] dark:text-slate-300">
                    {profile.cvProfileParagraphs.map((para) => (
                      <p key={para}>{para}</p>
                    ))}
                  </div>
                </div>

                {/* 2. SKILLS & CORE COMPETENCIES */}
                <div>
                  <h4 className="border-b border-[#0B1120] pb-1.5 font-display text-sm font-semibold uppercase tracking-[0.12em] text-[#0B1120] dark:border-white/30 dark:text-[#F1F5F9]">
                    Skills &amp; Core Competencies
                  </h4>
                  <ul className="mt-3.5 grid gap-x-8 gap-y-2.5 leading-relaxed text-[#334155] md:grid-cols-2 dark:text-slate-300">
                    {profile.cvCompetencies.map((item) => (
                      <li key={item.label} className="print-break-avoid flex items-start gap-2.5">
                        <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB] dark:bg-[#3B82F6]" />
                        <span>
                          <strong className="font-semibold text-[#0B1120] dark:text-[#F1F5F9]">
                            {item.label}:
                          </strong>{' '}
                          {item.detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 3. LANGUAGES */}
                <div className="print-break-avoid">
                  <h4 className="border-b border-[#0B1120] pb-1.5 font-display text-sm font-semibold uppercase tracking-[0.12em] text-[#0B1120] dark:border-white/30 dark:text-[#F1F5F9]">
                    Languages
                  </h4>
                  <ul className="mt-3.5 space-y-1.5 text-[#334155] dark:text-slate-300">
                    {languages.map((lang) => (
                      <li key={lang.name} className="flex items-start gap-2.5">
                        <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB] dark:bg-[#3B82F6]" />
                        <span>
                          <strong className="font-semibold text-[#0B1120] dark:text-[#F1F5F9]">
                            {lang.name}
                          </strong>{' '}
                          — {lang.level}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 4. PROFESSIONAL EXPERIENCE */}
                <div>
                  <h4 className="border-b border-[#0B1120] pb-1.5 font-display text-sm font-semibold uppercase tracking-[0.12em] text-[#0B1120] dark:border-white/30 dark:text-[#F1F5F9]">
                    Professional Experience
                  </h4>
                  <div className="mt-4 space-y-6">
                    {experiences.map((exp) => (
                      <div key={exp.id} className="print-break-avoid">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h5 className="font-display text-base font-semibold text-[#0B1120] dark:text-[#F1F5F9]">
                            {exp.role}
                          </h5>
                          <span className="font-mono text-xs tabular-nums text-[#1D4ED8] dark:text-[#60A5FA]">
                            {exp.period}
                          </span>
                        </div>
                        {exp.summary && (
                          <p className="mt-1.5 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
                            {exp.summary}
                          </p>
                        )}
                        <ul className="mt-2 space-y-1.5 leading-relaxed text-[#334155] dark:text-slate-300">
                          {exp.highlights.map((h) => (
                            <li key={h} className="flex items-start gap-2.5">
                              <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB] dark:bg-[#3B82F6]" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 5. PUBLICATION */}
                {publications.length > 0 && (
                  <div className="print-break-avoid">
                    <h4 className="border-b border-[#0B1120] pb-1.5 font-display text-sm font-semibold uppercase tracking-[0.12em] text-[#0B1120] dark:border-white/30 dark:text-[#F1F5F9]">
                      Publication
                    </h4>
                    <div className="mt-4 space-y-5">
                      {publications.map((pub) => (
                        <div key={pub.id}>
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h5 className="max-w-2xl font-display text-base font-semibold text-[#0B1120] dark:text-[#F1F5F9]">
                              {pub.title}
                            </h5>
                            <span className="font-mono text-xs tabular-nums text-[#1D4ED8] dark:text-[#60A5FA]">
                              {pub.year}
                            </span>
                          </div>
                          <p className="mt-1 text-sm italic text-[#475569] dark:text-slate-300">
                            {pub.journal}, 2026
                          </p>
                          <ul className="mt-2 space-y-1.5 leading-relaxed text-[#334155] dark:text-slate-300">
                            {pub.highlights.map((h) => (
                              <li key={h} className="flex items-start gap-2.5">
                                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB] dark:bg-[#3B82F6]" />
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>
                          <p className="mt-2 font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
                            DOI:{' '}
                            <a
                              href={pub.doiUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="underline underline-offset-2 transition-colors hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]"
                            >
                              {pub.doiLabel}
                            </a>
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 6. ORGANIZATIONAL EXPERIENCE */}
                {organizations.length > 0 && (
                  <div>
                    <h4 className="border-b border-[#0B1120] pb-1.5 font-display text-sm font-semibold uppercase tracking-[0.12em] text-[#0B1120] dark:border-white/30 dark:text-[#F1F5F9]">
                      Organizational Experience
                    </h4>
                    <div className="mt-4 space-y-5">
                      {organizations.map((org) => (
                        <div key={org.id} className="print-break-avoid">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h5 className="font-display text-base font-semibold text-[#0B1120] dark:text-[#F1F5F9]">
                              {org.name}
                            </h5>
                            <span className="font-mono text-xs tabular-nums text-[#1D4ED8] dark:text-[#60A5FA]">
                              {org.period}
                            </span>
                          </div>
                          {org.description && org.highlights && (
                            <p className="mt-1 text-sm text-[#475569] dark:text-slate-300">
                              {org.description}
                            </p>
                          )}
                          {org.highlights && org.highlights.length > 0 ? (
                            <ul className="mt-2 space-y-1.5 leading-relaxed text-[#334155] dark:text-slate-300">
                              {org.highlights.map((h) => (
                                <li key={h} className="flex items-start gap-2.5">
                                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB] dark:bg-[#3B82F6]" />
                                  <span>{h}</span>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="mt-1.5 text-sm text-[#334155] dark:text-slate-300">
                              {org.description}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 7. EDUCATION */}
                <div className="print-break-avoid">
                  <h4 className="border-b border-[#0B1120] pb-1.5 font-display text-sm font-semibold uppercase tracking-[0.12em] text-[#0B1120] dark:border-white/30 dark:text-[#F1F5F9]">
                    Education
                  </h4>
                  <div className="mt-4 space-y-4">
                    {education.map((ed) => (
                      <div key={ed.id} className="print-break-avoid">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h5 className="font-display text-base font-semibold text-[#0B1120] dark:text-[#F1F5F9]">
                            {ed.institution}
                          </h5>
                          <span className="font-mono text-xs tabular-nums text-[#1D4ED8] dark:text-[#60A5FA]">
                            {ed.period}
                          </span>
                        </div>
                        <p className="mt-0.5 text-sm text-[#334155] dark:text-slate-300">
                          {ed.field ? `${ed.degree} — ${ed.field}` : ed.degree}
                          {ed.gpa ? ` (${ed.gpa})` : ''}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* CLEAN FUTURISTIC FOOTER */}
      <footer className="no-print border-t border-slate-900/10 bg-[#0B1120] text-[#F1F5F9] dark:border-white/10 dark:bg-[#05070A]">
        <div className="mx-auto max-w-[1280px] px-6 py-12 md:px-10">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="font-display text-2xl font-semibold tracking-tight">{profile.wordmark}</p>
              <p className="mt-2 max-w-md text-xs leading-relaxed text-slate-400">
                Engineering portfolio in robotics, industrial automation, scientific publications, and personal CV of {profile.fullName}.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-300">
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 transition-colors hover:text-[#60A5FA]"
              >
                LinkedIn
              </a>
              <a
                href={profile.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 transition-colors hover:text-[#60A5FA]"
              >
                Instagram
              </a>
              <button
                type="button"
                onClick={() => setContactOpen(true)}
                className="underline underline-offset-4 transition-colors hover:text-[#60A5FA]"
              >
                Contact
              </button>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 font-mono text-xs text-slate-400">
            <span>© {new Date().getFullYear()} {profile.fullName}</span>
            <span>{profile.email} · {profile.phone}</span>
          </div>
        </div>
      </footer>

      {/* MODALS */}
      <ProjectDocModal project={activeProject} onClose={() => setActiveProject(null)} />
      <CertificatePreviewModal certificate={activeCert} onClose={() => setActiveCert(null)} />
      <ContactModal
        isOpen={contactOpen}
        profile={profile}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
