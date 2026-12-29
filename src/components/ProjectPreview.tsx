import type { JSX } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BookOpen,
  FileText,
  GraduationCap,
  Lock,
  Search,
  Sparkles,
  Zap,
} from 'lucide-react';
import type { ProjectPreviewType } from '../data/portfolioData.ts';
import { cn } from '../utils/cn.ts';

export function GitHubIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
      />
    </svg>
  );
}

export function LinkedInIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function PreviewChrome({
  label,
  badge,
  accentHex = '#4f6eff',
}: {
  label: string;
  badge?: string;
  accentHex?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-2 border-b border-border-subtle bg-elevated/90 px-4 py-2.5 backdrop-blur-sm">
      <div className="flex min-w-0 items-center gap-2">
        <span
          className="h-2 w-2 shrink-0 rounded-full"
          style={{ backgroundColor: accentHex }}
          aria-hidden="true"
        />
        <span className="truncate font-mono text-[11px] font-medium text-ink-secondary">
          {label}
        </span>
      </div>
      {badge && (
        <span className="shrink-0 rounded border border-border-subtle bg-surface px-2 py-0.5 font-mono text-[10px] text-ink-dim">
          {badge}
        </span>
      )}
    </div>
  );
}

function EduMentorVisual({ isDetail }: { isDetail: boolean }) {
  const roles = ['Student', 'Teacher', 'Admin', 'Parent'];
  const nodes = ['Course', 'Chapter', 'Topic', 'Lesson'];
  const quizFlags = ['shuffleQuestions', 'shuffleOptions', 'negativeMarking'];

  return (
    <div className="flex h-full flex-col justify-between">
      <PreviewChrome
        label="/api/v1 · 362 routes"
        badge="Groq llama3-70b · Redis · BullMQ"
        accentHex="#4f6eff"
      />
      <div className={cn('grid flex-1 grid-cols-12 gap-3 p-4', isDetail && 'gap-4 p-5')}>
        <div className="col-span-7 flex flex-col justify-between rounded-xl border border-border-subtle bg-elevated/85 p-3">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-ink">
              <GraduationCap className="h-3.5 w-3.5 text-accent-glow" />
              4-Role RBAC
            </span>
            <span className="rounded bg-accent/15 px-2 py-0.5 font-mono text-[10px] text-accent-glow">
              Classes 6–12
            </span>
          </div>

          <div className="my-2.5 flex flex-wrap gap-1.5">
            {roles.map((role, idx) => (
              <span
                key={role}
                className={cn(
                  'rounded-md border px-2 py-0.5 font-mono text-[10px]',
                  idx === 0
                    ? 'border-accent/40 bg-accent/15 text-accent-glow'
                    : 'border-border-subtle bg-surface text-ink-secondary'
                )}
              >
                {role}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5 border-t border-border-subtle pt-2.5">
            {nodes.map((node, index) => (
              <div key={node} className="flex items-center gap-1.5">
                <span className="rounded border border-border-subtle bg-surface px-1.5 py-0.5 font-mono text-[9.5px] text-ink-secondary">
                  {node}
                </span>
                {index < nodes.length - 1 && (
                  <ArrowRight className="h-2.5 w-2.5 shrink-0 text-ink-dim" />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-5 flex flex-col justify-between rounded-xl border border-border-subtle bg-elevated/85 p-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-medium text-ink">Quiz Engine</span>
            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-accent-glow">
              <Zap className="h-3 w-3" />
              Socket.io
            </span>
          </div>

          <div className="my-2 space-y-1.5">
            {quizFlags.map((flag) => (
              <div
                key={flag}
                className="flex items-center justify-between rounded-md bg-surface px-2 py-1 font-mono text-[9.5px]"
              >
                <span className="truncate text-ink-secondary">{flag}</span>
                <span className="text-emerald-700 dark:text-emerald-400">true</span>
              </div>
            ))}
          </div>

          <div className="flex h-6 items-end gap-1.5 pt-1" aria-hidden="true">
            {[42, 68, 54, 86, 72, 95].map((height, i) => (
              <div
                key={i}
                style={{ height: `${height}%` }}
                className="flex-1 rounded-t-sm bg-accent/45"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function LibraryVisual({ isDetail }: { isDetail: boolean }) {
  return (
    <div className="flex h-full flex-col justify-between">
      <PreviewChrome
        label="aiService.ts · NLP Catalog Search"
        badge="TypeScript · Partitioned JSON"
        accentHex="#38bdf8"
      />
      <div className={cn('flex flex-1 flex-col justify-between gap-3 p-4', isDetail && 'gap-4 p-5')}>
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border-subtle bg-elevated/85 px-3 py-2">
          <div className="flex min-w-0 items-center gap-2">
            <Search className="h-3.5 w-3.5 shrink-0 text-sky-700 dark:text-sky-400" />
            <span className="truncate font-mono text-[11px] text-ink-secondary">
              nlp.search(&quot;distributed systems &amp; algorithms&quot;)
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            <span className="rounded bg-surface px-2 py-0.5 font-mono text-[9.5px] text-ink-dim">
              Google Books
            </span>
            <span className="rounded bg-surface px-2 py-0.5 font-mono text-[9.5px] text-ink-dim">
              Open Library
            </span>
          </div>
        </div>

        <div className="grid flex-1 grid-cols-12 gap-3">
          <div className="col-span-6 flex flex-col justify-between rounded-xl border border-border-subtle bg-elevated/85 p-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-ink">
                <BookOpen className="h-3.5 w-3.5 text-sky-700 dark:text-sky-400" />
                Catalog &amp; PDF Vault
              </span>
              <Lock className="h-3 w-3 text-ink-dim" />
            </div>
            <div className="space-y-1.5 pt-2">
              <div className="rounded-md bg-surface px-2 py-1 font-mono text-[10px] text-ink-secondary">
                RBAC: Admin · Librarian · User
              </div>
              <div className="rounded-md bg-surface px-2 py-1 font-mono text-[10px] text-ink-dim">
                Multer PDF Upload &amp; Viewer
              </div>
            </div>
          </div>

          <div className="col-span-6 flex flex-col justify-between rounded-xl border border-border-subtle bg-elevated/85 p-3">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-ink">
              <AlertTriangle className="h-3.5 w-3.5 text-amber-700 dark:text-amber-400" />
              Circulation Engine
            </span>
            <div className="space-y-1.5 pt-2">
              <div className="flex items-center justify-between rounded-md border border-amber-600/30 bg-amber-500/12 px-2 py-1 font-mono text-[10px] text-amber-800 dark:border-amber-500/25 dark:bg-amber-500/10 dark:text-amber-300">
                <span>Overdue Monitor</span>
                <span>active</span>
              </div>
              <div className="flex items-center justify-between rounded-md border border-emerald-600/30 bg-emerald-500/12 px-2 py-1 font-mono text-[10px] text-emerald-800 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-300">
                <span>Reservations</span>
                <span>synced</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CircuitBreakerVisual({ isDetail }: { isDetail: boolean }) {
  const states = [
    {
      name: 'CLOSED',
      sub: '< 50% err',
      cls: 'border-emerald-600/30 bg-emerald-500/10 text-emerald-800 dark:border-emerald-500/35 dark:text-emerald-300',
      dot: 'bg-emerald-600 dark:bg-emerald-400',
    },
    {
      name: 'OPEN',
      sub: '30s trip',
      cls: 'border-rose-600/30 bg-rose-500/10 text-rose-800 dark:border-rose-500/35 dark:text-rose-300',
      dot: 'bg-rose-600 dark:bg-rose-400',
    },
    {
      name: 'HALF_OPEN',
      sub: '3 probes',
      cls: 'border-sky-600/30 bg-sky-500/10 text-sky-800 dark:border-sky-500/35 dark:text-sky-300',
      dot: 'bg-sky-600 dark:bg-sky-400',
    },
  ];

  return (
    <div className="flex h-full flex-col justify-between">
      <PreviewChrome
        label="POST /payment · Persistent FSM"
        badge="GET /metrics · 15/15 Tests"
        accentHex="#10b981"
      />
      <div className={cn('flex flex-1 flex-col justify-between gap-3 p-4', isDetail && 'gap-4 p-5')}>
        <div className="rounded-xl border border-border-subtle bg-elevated/85 p-3">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-ink">
              <Activity className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
              MongoDB-Persisted State Machine
            </span>
            <span className="font-mono text-[10px] text-ink-dim">12 endpoints</span>
          </div>

          <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-1.5">
            {states.map((st, idx) => (
              <div key={st.name} className="contents">
                <div className={cn('rounded-lg border px-2 py-2 text-center', st.cls)}>
                  <div className="flex items-center justify-center gap-1.5">
                    <span className={cn('h-1.5 w-1.5 rounded-full', st.dot)} />
                    <span className="font-mono text-[10px] font-semibold tracking-tight">
                      {st.name}
                    </span>
                  </div>
                  <p className="mt-0.5 font-mono text-[9px] opacity-85">{st.sub}</p>
                </div>
                {idx < states.length - 1 && (
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-ink-dim" />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          {[
            { k: 'threshold', v: '5 fails' },
            { k: 'windowSize', v: '60,000ms' },
            { k: 'successReq', v: '3 / 3' },
          ].map((item) => (
            <div
              key={item.k}
              className="rounded-lg border border-border-subtle bg-elevated/85 px-3 py-2"
            >
              <p className="font-mono text-[9.5px] text-ink-dim">{item.k}</p>
              <p className="mt-0.5 font-mono text-xs font-semibold text-ink">
                {item.v}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CareerForgeVisual({ isDetail }: { isDetail: boolean }) {
  const weights = [
    { label: 'Keywords', pct: 40, bar: 'w-[80%] bg-accent' },
    { label: 'Structure', pct: 20, bar: 'w-[40%] bg-accent-glow' },
    { label: 'Action Verbs', pct: 15, bar: 'w-[30%] bg-sky-600 dark:bg-sky-400' },
    { label: 'Formatting', pct: 15, bar: 'w-[30%] bg-purple-600 dark:bg-purple-400' },
    { label: 'Density', pct: 10, bar: 'w-[20%] bg-zinc-500 dark:bg-zinc-400' },
  ];

  const dimensions = ['accuracy', 'clarity', 'confidence', 'completeness', 'depth'];

  return (
    <div className="flex h-full flex-col justify-between">
      <PreviewChrome
        label="/api/resume/analyze · atsScorer.js"
        badge="gpt-4o-mini · pdf-parse"
        accentHex="#6366f1"
      />
      <div className={cn('grid flex-1 grid-cols-12 gap-3 p-4', isDetail && 'gap-4 p-5')}>
        <div className="col-span-7 flex flex-col justify-between rounded-xl border border-border-subtle bg-elevated/85 p-3">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-ink">
              <FileText className="h-3.5 w-3.5 text-accent-glow" />
              ATS Weight Model
            </span>
            <span className="font-mono text-[10px] text-ink-dim">100%</span>
          </div>

          <div className="mt-2.5 space-y-2">
            {weights.map((w) => (
              <div key={w.label} className="space-y-1">
                <div className="flex items-center justify-between font-mono text-[9.5px]">
                  <span className="text-ink-secondary">{w.label}</span>
                  <span className="text-ink">{w.pct}%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface">
                  <div className={cn('h-full rounded-full', w.bar)} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-5 flex flex-col justify-between rounded-xl border border-border-subtle bg-elevated/85 p-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-medium text-ink">Interview Eval</span>
            <Sparkles className="h-3.5 w-3.5 text-accent-glow" />
          </div>

          <div className="my-2 flex flex-col gap-1.5">
            {dimensions.map((dim) => (
              <div
                key={dim}
                className="flex items-center justify-between rounded-md border border-border-subtle bg-surface px-2 py-1"
              >
                <span className="font-mono text-[9.5px] text-ink-secondary">{dim}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-accent-glow" />
              </div>
            ))}
          </div>

          <p className="font-mono text-[9.5px] text-ink-dim">15 REST endpoints</p>
        </div>
      </div>
    </div>
  );
}

const PREVIEW_COMPONENTS: Record<ProjectPreviewType, (props: { isDetail: boolean }) => JSX.Element> = {
  edumentor: EduMentorVisual,
  library: LibraryVisual,
  'circuit-breaker': CircuitBreakerVisual,
  careerforge: CareerForgeVisual,
};

export interface ProjectPreviewProps {
  previewType: ProjectPreviewType;
  title?: string;
  variant?: 'showcase' | 'detail';
  className?: string;
}

/**
 * Bespoke dark-obsidian architectural system visual for each verified project.
 */
export function ProjectPreview({
  previewType,
  title = 'Project architecture schematic',
  variant = 'showcase',
  className,
}: ProjectPreviewProps) {
  const isDetail = variant === 'detail';
  const PreviewBody = PREVIEW_COMPONENTS[previewType];

  return (
    <div
      role="img"
      aria-label={`${title} technical architecture schematic`}
      data-shadow-inflect={isDetail ? '' : undefined}
      className={cn(
        'relative overflow-hidden rounded-2xl border border-border-subtle bg-surface/95 select-none',
        'bg-[radial-gradient(circle_at_top_right,rgba(79,110,255,0.12),transparent_55%),radial-gradient(circle_at_bottom_left,rgba(114,139,255,0.08),transparent_55%)]',
        isDetail ? 'min-h-[250px]' : 'min-h-[270px] sm:min-h-[300px]',
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'radial-gradient(circle, var(--text-dim) 0.75px, transparent 0.75px)',
          backgroundSize: '18px 18px',
        }}
      />

      <div className="relative z-10 h-full">
        {PreviewBody ? (
          <PreviewBody isDetail={isDetail} />
        ) : (
          <div className="flex h-full items-center justify-center p-6 font-mono text-xs text-ink-dim">
            Architecture schematic unavailable
          </div>
        )}
      </div>
    </div>
  );
}

export default ProjectPreview;
