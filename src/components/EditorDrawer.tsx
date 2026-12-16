import { useEffect, useState, useRef } from 'react';
import { X, Download, Upload, RotateCcw, Plus, Trash2, Check } from 'lucide-react';
import type { PortfolioStore, ProjectCategory } from '../data/portfolioData';

interface EditorDrawerProps {
  isOpen: boolean;
  data: PortfolioStore;
  onClose: () => void;
  onChange: (next: PortfolioStore) => void;
  onReset: () => void;
}

type EditorTab = 'profile' | 'projects' | 'education';

export function EditorDrawer({ isOpen, data, onClose, onChange, onReset }: EditorDrawerProps) {
  const [activeTab, setActiveTab] = useState<EditorTab>('profile');
  const [savedNotice, setSavedNotice] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [newProjTitle, setNewProjTitle] = useState('');
  const [newProjCategory, setNewProjCategory] = useState<Exclude<ProjectCategory, 'All'>>('Robotics & AUV');
  const [newProjYear, setNewProjYear] = useState('2026');
  const [newProjSummary, setNewProjSummary] = useState('');

  const [newEduSchool, setNewEduSchool] = useState('');
  const [newEduDegree, setNewEduDegree] = useState('Applied Bachelor (D4)');
  const [newEduField, setNewEduField] = useState('');
  const [newEduPeriod, setNewEduPeriod] = useState('2021 — 2025');
  const [newEduGpa, setNewEduGpa] = useState('');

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

  const triggerNotice = () => {
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 1800);
  };

  const updateProfile = (field: keyof PortfolioStore['profile'], value: string) => {
    onChange({
      ...data,
      profile: {
        ...data.profile,
        [field]: value
      }
    });
    triggerNotice();
  };

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjTitle.trim()) return;
    const nextIndex = String(data.projects.length + 1).padStart(2, '0');
    const id = `custom-${Date.now()}`;
    onChange({
      ...data,
      projects: [
        {
          id,
          code: `PRJ-${nextIndex}`,
          title: newProjTitle.trim(),
          category: newProjCategory,
          year: newProjYear.trim() || '2026',
          clientOrContext: 'Personal Project',
          role: 'Robotics / Systems Engineer',
          duration: '4 Weeks',
          summary: newProjSummary.trim() || 'Project technical summary can be updated in the data file.',
          problem: 'Documents the primary engineering challenge solved in this project.',
          solution: 'Applies a clean, reliable, and maintainable system architecture.',
          impact: 'Improves operational efficiency and technical documentation clarity.',
          stack: ['SolidWorks', 'ESP32', 'Testing'],
          imageAlt: `Architecture diagram for ${newProjTitle.trim()}`,
          schematicType: 'erp',
          specs: [
            { label: 'Hosting', value: 'Cloudflare Pages' },
            { label: 'Status', value: 'Documented' }
          ],
          architectureSteps: [
            'Requirements planning and initial specification.',
            'Core module development and local testing.',
            'Commit & push changes to GitHub.',
            'Automatic global release via Cloudflare Pages.'
          ],
          documentation: [
            {
              title: 'Initial Note',
              body: 'This project was added directly from the Data Editor. Export JSON to save changes permanently in your GitHub repository.'
            }
          ]
        },
        ...data.projects
      ]
    });
    setNewProjTitle('');
    setNewProjSummary('');
    triggerNotice();
  };

  const handleDeleteProject = (id: string) => {
    onChange({
      ...data,
      projects: data.projects.filter((p) => p.id !== id)
    });
    triggerNotice();
  };

  const handleAddEducation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEduSchool.trim()) return;
    onChange({
      ...data,
      education: [
        {
          id: `edu-${Date.now()}`,
          institution: newEduSchool.trim(),
          degree: newEduDegree.trim() || 'Applied Bachelor (D4)',
          field: newEduField.trim() || 'Robotics Engineering Technology',
          period: newEduPeriod.trim() || '2021 — 2025',
          location: data.profile.location,
          gpa: newEduGpa.trim() || '-',
          thesis: 'Add your capstone thesis title or primary academic focus.',
          coursework: ['Underwater Robotics', 'Control Systems & PID', 'Industrial Electrical Systems'],
          achievements: ['Graduated with strong academic standing.']
        },
        ...data.education
      ]
    });
    setNewEduSchool('');
    setNewEduField('');
    setNewEduGpa('');
    triggerNotice();
  };

  const handleDeleteEducation = (id: string) => {
    onChange({
      ...data,
      education: data.education.filter((ed) => ed.id !== id)
    });
    triggerNotice();
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'portfolio-data.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as PortfolioStore;
        if (parsed && parsed.profile && Array.isArray(parsed.projects)) {
          onChange(parsed);
          triggerNotice();
        }
      } catch {
        // Safely ignore invalid JSON files
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div
      className="backdrop-enter fixed inset-0 z-50 flex justify-end bg-[#04060A]/75 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="editor-drawer-title"
    >
      <div
        className="drawer-enter flex h-full w-full max-w-xl flex-col border-l border-slate-900/15 bg-white text-[#0B1120] dark:border-white/15 dark:bg-[#0E1218] dark:text-[#F1F5F9]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-900/10 bg-[#EDF1F6] px-6 py-4 dark:border-white/10 dark:bg-[#07090D]">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
              <span>Local Customization</span>
              {savedNotice && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-[#1D4ED8] dark:text-[#60A5FA]">
                    <Check className="h-3 w-3" /> Saved
                  </span>
                </>
              )}
            </div>
            <h2 id="editor-drawer-title" className="mt-1 font-display text-xl font-semibold tracking-tight">
              Edit Portfolio & CV Data
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-md border border-slate-900/15 text-[#0B1120] transition-colors hover:bg-[#0B1120] hover:text-white dark:border-white/15 dark:text-[#F1F5F9] dark:hover:bg-white dark:hover:text-[#07090D]"
            aria-label="Close data editor"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid grid-cols-3 border-b border-slate-900/10 bg-[#EDF1F6]/60 dark:border-white/10 dark:bg-[#07090D]/60">
          {([
            ['profile', 'Profile'],
            ['projects', `Projects (${data.projects.length})`],
            ['education', `Education (${data.education.length})`]
          ] as [EditorTab, string][]).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setActiveTab(key)}
              className={`border-b-2 px-3 py-3 text-xs font-medium transition-colors whitespace-nowrap ${
                activeTab === key
                  ? 'border-[#2563EB] bg-white text-[#0B1120] dark:border-[#3B82F6] dark:bg-[#141923] dark:text-[#F1F5F9]'
                  : 'border-transparent text-[#475569] hover:text-[#0B1120] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {activeTab === 'profile' && (
            <div className="space-y-4">
              <p className="text-xs leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                Changes save automatically in your browser. Click <strong>Export JSON</strong> below to download a backup before committing updates to GitHub.
              </p>
              <label className="block">
                <span className="text-xs font-medium">Full Name</span>
                <input
                  type="text"
                  value={data.profile.fullName}
                  onChange={(e) => updateProfile('fullName', e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-slate-900/15 bg-[#F4F6F9] px-3 py-2 text-sm dark:border-white/15 dark:bg-[#141923]"
                />
              </label>
              <label className="block">
                <span className="text-xs font-medium">Header Wordmark</span>
                <input
                  type="text"
                  value={data.profile.wordmark}
                  onChange={(e) => updateProfile('wordmark', e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-slate-900/15 bg-[#F4F6F9] px-3 py-2 text-sm dark:border-white/15 dark:bg-[#141923]"
                />
              </label>
              <label className="block">
                <span className="text-xs font-medium">Role / Discipline</span>
                <input
                  type="text"
                  value={data.profile.roleTitle}
                  onChange={(e) => updateProfile('roleTitle', e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-slate-900/15 bg-[#F4F6F9] px-3 py-2 text-sm dark:border-white/15 dark:bg-[#141923]"
                />
              </label>
              <label className="block">
                <span className="text-xs font-medium">Hero Headline</span>
                <input
                  type="text"
                  value={data.profile.headline}
                  onChange={(e) => updateProfile('headline', e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-slate-900/15 bg-[#F4F6F9] px-3 py-2 text-sm dark:border-white/15 dark:bg-[#141923]"
                />
              </label>
              <label className="block">
                <span className="text-xs font-medium">Profile Summary</span>
                <textarea
                  rows={4}
                  value={data.profile.introParagraph}
                  onChange={(e) => updateProfile('introParagraph', e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-slate-900/15 bg-[#F4F6F9] px-3 py-2 text-sm dark:border-white/15 dark:bg-[#141923]"
                />
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-xs font-medium">Email</span>
                  <input
                    type="email"
                    value={data.profile.email}
                    onChange={(e) => updateProfile('email', e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-slate-900/15 bg-[#F4F6F9] px-3 py-2 text-sm dark:border-white/15 dark:bg-[#141923]"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-medium">Phone Number</span>
                  <input
                    type="text"
                    value={data.profile.phone}
                    onChange={(e) => updateProfile('phone', e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-slate-900/15 bg-[#F4F6F9] px-3 py-2 text-sm dark:border-white/15 dark:bg-[#141923]"
                  />
                </label>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-xs font-medium">Location</span>
                  <input
                    type="text"
                    value={data.profile.location}
                    onChange={(e) => updateProfile('location', e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-slate-900/15 bg-[#F4F6F9] px-3 py-2 text-sm dark:border-white/15 dark:bg-[#141923]"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-medium">LinkedIn URL</span>
                  <input
                    type="url"
                    value={data.profile.linkedinUrl}
                    onChange={(e) => updateProfile('linkedinUrl', e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-slate-900/15 bg-[#F4F6F9] px-3 py-2 text-sm dark:border-white/15 dark:bg-[#141923]"
                  />
                </label>
              </div>
            </div>
          )}

          {activeTab === 'projects' && (
            <div className="space-y-6">
              <form
                onSubmit={handleAddProject}
                className="space-y-3 rounded-lg border border-slate-900/10 bg-[#F4F6F9] p-4 dark:border-white/10 dark:bg-[#141923]"
              >
                <h3 className="font-display text-sm font-semibold">Add New Project Documentation</h3>
                <input
                  type="text"
                  required
                  placeholder="Project title"
                  value={newProjTitle}
                  onChange={(e) => setNewProjTitle(e.target.value)}
                  className="w-full rounded-md border border-slate-900/15 bg-white px-3 py-2 text-sm dark:border-white/15 dark:bg-[#0E1218]"
                />
                <div className="grid grid-cols-2 gap-3">
                  <select
                    value={newProjCategory}
                    onChange={(e) => setNewProjCategory(e.target.value as Exclude<ProjectCategory, 'All'>)}
                    className="rounded-md border border-slate-900/15 bg-white px-3 py-2 text-xs dark:border-white/15 dark:bg-[#0E1218]"
                  >
                    <option value="Robotics & AUV">Robotics &amp; AUV</option>
                    <option value="Automation & ESD">Automation &amp; ESD</option>
                    <option value="Web Systems">Web Systems</option>
                    <option value="Electrical & PCB">Electrical &amp; PCB</option>
                    <option value="Publication">Publication</option>
                  </select>
                  <input
                    type="text"
                    placeholder="Year"
                    value={newProjYear}
                    onChange={(e) => setNewProjYear(e.target.value)}
                    className="rounded-md border border-slate-900/15 bg-white px-3 py-2 text-xs tabular-nums dark:border-white/15 dark:bg-[#0E1218]"
                  />
                </div>
                <textarea
                  rows={2}
                  placeholder="Brief project summary"
                  value={newProjSummary}
                  onChange={(e) => setNewProjSummary(e.target.value)}
                  className="w-full rounded-md border border-slate-900/15 bg-white px-3 py-2 text-sm dark:border-white/15 dark:bg-[#0E1218]"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-md bg-[#2563EB] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Project</span>
                </button>
              </form>

              <ul className="divide-y divide-slate-900/10 overflow-hidden rounded-lg border border-slate-900/10 dark:divide-white/10 dark:border-white/10">
                {data.projects.map((p) => (
                  <li key={p.id} className="flex items-center justify-between gap-3 bg-[#F4F6F9] px-4 py-3 dark:bg-[#141923]">
                    <div className="min-w-0">
                      <p className="font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
                        {p.code} · {p.year}
                      </p>
                      <p className="truncate text-sm font-medium">{p.title}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteProject(p.id)}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-slate-900/15 text-[#475569] transition-colors hover:border-red-500 hover:text-red-500 dark:border-white/15 dark:text-[#94A3B8]"
                      aria-label={`Delete project ${p.title}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === 'education' && (
            <div className="space-y-6">
              <form
                onSubmit={handleAddEducation}
                className="space-y-3 rounded-lg border border-slate-900/10 bg-[#F4F6F9] p-4 dark:border-white/10 dark:bg-[#141923]"
              >
                <h3 className="font-display text-sm font-semibold">Add Education Entry</h3>
                <input
                  type="text"
                  required
                  placeholder="University / school name"
                  value={newEduSchool}
                  onChange={(e) => setNewEduSchool(e.target.value)}
                  className="w-full rounded-md border border-slate-900/15 bg-white px-3 py-2 text-sm dark:border-white/15 dark:bg-[#0E1218]"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Degree (e.g., D4)"
                    value={newEduDegree}
                    onChange={(e) => setNewEduDegree(e.target.value)}
                    className="rounded-md border border-slate-900/15 bg-white px-3 py-2 text-xs dark:border-white/15 dark:bg-[#0E1218]"
                  />
                  <input
                    type="text"
                    placeholder="Period (2021 — 2025)"
                    value={newEduPeriod}
                    onChange={(e) => setNewEduPeriod(e.target.value)}
                    className="rounded-md border border-slate-900/15 bg-white px-3 py-2 text-xs tabular-nums dark:border-white/15 dark:bg-[#0E1218]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Major / field of study"
                    value={newEduField}
                    onChange={(e) => setNewEduField(e.target.value)}
                    className="rounded-md border border-slate-900/15 bg-white px-3 py-2 text-xs dark:border-white/15 dark:bg-[#0E1218]"
                  />
                  <input
                    type="text"
                    placeholder="GPA / Honors"
                    value={newEduGpa}
                    onChange={(e) => setNewEduGpa(e.target.value)}
                    className="rounded-md border border-slate-900/15 bg-white px-3 py-2 text-xs tabular-nums dark:border-white/15 dark:bg-[#0E1218]"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-md bg-[#2563EB] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Education</span>
                </button>
              </form>

              <ul className="divide-y divide-slate-900/10 overflow-hidden rounded-lg border border-slate-900/10 dark:divide-white/10 dark:border-white/10">
                {data.education.map((ed) => (
                  <li key={ed.id} className="flex items-center justify-between gap-3 bg-[#F4F6F9] px-4 py-3 dark:bg-[#141923]">
                    <div className="min-w-0">
                      <p className="font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
                        {ed.degree} · {ed.period}
                      </p>
                      <p className="truncate text-sm font-medium">{ed.institution}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteEducation(ed.id)}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-slate-900/15 text-[#475569] transition-colors hover:border-red-500 hover:text-red-500 dark:border-white/15 dark:text-[#94A3B8]"
                      aria-label={`Delete education ${ed.institution}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-900/10 bg-[#EDF1F6] px-6 py-4 dark:border-white/10 dark:bg-[#07090D]">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#2563EB] px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export JSON</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              onChange={handleImportJson}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-900/15 bg-white px-3 py-2 text-xs font-medium transition-colors hover:border-[#1D4ED8] dark:border-white/15 dark:bg-[#141923] dark:hover:border-[#3B82F6]"
            >
              <Upload className="h-3.5 w-3.5" />
              <span>Import JSON</span>
            </button>
          </div>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-900/15 bg-white px-3 py-2 text-xs text-[#475569] transition-colors hover:border-red-500 hover:text-red-500 dark:border-white/15 dark:bg-[#141923] dark:text-[#94A3B8]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>
    </div>
  );
}
