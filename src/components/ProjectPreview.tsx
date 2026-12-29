import type { JSX } from 'react';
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
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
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

function PlateHeader({
  left,
  right,
}: {
  left: string;
  right: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-rule px-5 py-3 font-mono text-[10px] tracking-[0.09em] text-ink-muted uppercase sm:px-6">
      <span className="truncate">{left}</span>
      <span className="shrink-0 tabular-nums">{right}</span>
    </div>
  );
}

function EduMentorPlate() {
  return (
    <div className="flex h-full flex-col justify-between">
      <PlateHeader left="EduMentor · /api/v1" right="362 routes · Express 5" />

      <div className="flex flex-1 flex-col justify-center gap-5 px-5 py-5 sm:px-6 sm:py-6">
        {/* RBAC Access Band */}
        <div>
          <p className="mb-2 font-mono text-[9.5px] tracking-[0.12em] text-ink-muted uppercase">
            Access Layer · 4-Role RBAC (Classes 6–12)
          </p>
          <div className="grid grid-cols-4 border border-rule bg-canvas/70">
            {['Student', 'Teacher', 'Admin', 'Parent'].map((role, idx) => (
              <div
                key={role}
                className={cn(
                  'px-2 py-2 text-center font-mono text-[10.5px] sm:text-[11px]',
                  idx > 0 && 'border-l border-rule',
                  idx === 0 ? 'bg-accent/10 font-medium text-accent' : 'text-ink-secondary'
                )}
              >
                {role}
              </div>
            ))}
          </div>
        </div>

        {/* SVG Curriculum Hierarchy */}
        <svg
          viewBox="0 0 600 108"
          className="h-auto w-full"
          aria-hidden="true"
        >
          <text
            x="0"
            y="11"
            fill="var(--text-muted)"
            fontSize="9.5"
            fontFamily="IBM Plex Mono, monospace"
            letterSpacing="1.1"
          >
            CURRICULUM GRAPH &amp; ASYNC WORKFLOW
          </text>

          {[
            { x: 0, label: 'Course' },
            { x: 156, label: 'Chapter' },
            { x: 312, label: 'Topic' },
            { x: 468, label: 'Lesson' },
          ].map((node, i, arr) => (
            <g key={node.label}>
              <rect
                x={node.x}
                y={22}
                width={132}
                height={34}
                fill="var(--bg-canvas)"
                stroke={i === 0 ? 'var(--accent)' : 'var(--rule-strong)'}
                strokeWidth="1"
              />
              <text
                x={node.x + 66}
                y={43}
                textAnchor="middle"
                fill="var(--text-primary)"
                fontSize="11.5"
                fontFamily="IBM Plex Mono, monospace"
              >
                {node.label}
              </text>
              {i < arr.length - 1 && (
                <g>
                  <line
                    x1={node.x + 132}
                    y1={39}
                    x2={node.x + 154}
                    y2={39}
                    stroke="var(--accent)"
                    strokeWidth="1"
                  />
                  <polyline
                    points={`${node.x + 149},35 ${node.x + 154},39 ${node.x + 149},43`}
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="1"
                  />
                </g>
              )}
            </g>
          ))}

          {/* Vertical connector lines into Async Queue lane */}
          <line x1="66" y1="56" x2="66" y2="74" stroke="var(--rule-strong)" strokeDasharray="3 3" />
          <line x1="222" y1="56" x2="222" y2="74" stroke="var(--rule-strong)" strokeDasharray="3 3" />
          <line x1="378" y1="56" x2="378" y2="74" stroke="var(--rule-strong)" strokeDasharray="3 3" />
          <line x1="534" y1="56" x2="534" y2="74" stroke="var(--rule-strong)" strokeDasharray="3 3" />

          <rect
            x="0"
            y="74"
            width="600"
            height="28"
            fill="var(--bg-linen)"
            stroke="var(--rule-strong)"
            strokeWidth="1"
          />
          <text
            x="16"
            y="92"
            fill="var(--text-secondary)"
            fontSize="10"
            fontFamily="IBM Plex Mono, monospace"
          >
            Redis Cache  ·  BullMQ Job Queues  ·  Socket.io Events  ·  Groq Llama 3 70B
          </text>
        </svg>
      </div>

      {/* Footer Spec Line */}
      <div className="grid grid-cols-3 border-t border-rule font-mono text-[10px]">
        {[
          { k: 'shuffleQuestions', v: 'enabled' },
          { k: 'shuffleOptions', v: 'enabled' },
          { k: 'negativeMarking', v: 'configurable' },
        ].map((item, idx) => (
          <div
            key={item.k}
            className={cn(
              'px-4 py-2.5 sm:px-5',
              idx > 0 && 'border-l border-rule'
            )}
          >
            <span className="block truncate text-ink-muted">{item.k}</span>
            <span className="text-ink">{item.v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function LibraryPlate() {
  return (
    <div className="flex h-full flex-col justify-between">
      <PlateHeader left="aiService.ts · Library Operations" right="Full TypeScript" />

      <div className="flex flex-1 flex-col justify-center gap-5 px-5 py-5 sm:px-6 sm:py-6">
        <div className="border border-rule bg-canvas px-3.5 py-2.5 font-mono text-[11px] text-ink-secondary">
          <span className="text-accent">search</span>
          <span className="text-ink-muted">(</span>
          <span className="text-ink">&quot;distributed systems &amp; algorithms&quot;</span>
          <span className="text-ink-muted">)</span>
        </div>

        <svg viewBox="0 0 600 132" className="h-auto w-full" aria-hidden="true">
          {/* Left Source Nodes */}
          {[
            { y: 6, label: 'Google Books API', sub: 'external metadata' },
            { y: 50, label: 'Open Library API', sub: 'catalog enrichment' },
            { y: 94, label: 'Partitioned JSON', sub: 'books · users · loans' },
          ].map((src) => (
            <g key={src.label}>
              <rect
                x="0"
                y={src.y}
                width="196"
                height="34"
                fill="var(--bg-canvas)"
                stroke="var(--rule-strong)"
              />
              <text
                x="12"
                y={src.y + 15}
                fill="var(--text-primary)"
                fontSize="10.5"
                fontFamily="IBM Plex Mono, monospace"
              >
                {src.label}
              </text>
              <text
                x="12"
                y={src.y + 27}
                fill="var(--text-muted)"
                fontSize="8.5"
                fontFamily="IBM Plex Mono, monospace"
              >
                {src.sub}
              </text>
              <path
                d={`M 196 ${src.y + 17} C 232 ${src.y + 17}, 228 67, 260 67`}
                fill="none"
                stroke="var(--rule-strong)"
                strokeWidth="1"
              />
            </g>
          ))}

          {/* Center NLP Box */}
          <rect
            x="260"
            y="38"
            width="148"
            height="58"
            fill="var(--bg-linen)"
            stroke="var(--accent)"
            strokeWidth="1.2"
          />
          <text
            x="334"
            y="62"
            textAnchor="middle"
            fill="var(--accent)"
            fontSize="10.5"
            fontWeight="500"
            fontFamily="IBM Plex Mono, monospace"
          >
            aiService.ts
          </text>
          <text
            x="334"
            y="78"
            textAnchor="middle"
            fill="var(--text-secondary)"
            fontSize="9"
            fontFamily="IBM Plex Mono, monospace"
          >
            NLP match &amp; ranking
          </text>

          <path
            d="M 408 67 L 423 67 L 423 40 L 436 40"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1"
          />
          <polyline points="431,36 436,40 431,44" fill="none" stroke="var(--accent)" strokeWidth="1" />
          <path
            d="M 423 67 L 423 94 L 436 94"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1"
          />
          <polyline points="431,90 436,94 431,98" fill="none" stroke="var(--accent)" strokeWidth="1" />

          {/* Right Output Nodes */}
          <rect x="438" y="20" width="162" height="40" fill="var(--bg-canvas)" stroke="var(--rule-strong)" />
          <text x="452" y="38" fill="var(--text-primary)" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
            PDF Vault Viewer
          </text>
          <text x="452" y="51" fill="var(--text-muted)" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
            Multer upload &amp; read
          </text>

          <rect x="438" y="74" width="162" height="40" fill="var(--bg-canvas)" stroke="var(--rule-strong)" />
          <text x="452" y="92" fill="var(--text-primary)" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
            Circulation Engine
          </text>
          <text x="452" y="105" fill="var(--text-muted)" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
            overdue &amp; reservations
          </text>
        </svg>
      </div>

      <div className="grid grid-cols-2 border-t border-rule font-mono text-[10px]">
        <div className="px-5 py-2.5">
          <span className="text-ink-muted">RBAC · </span>
          <span className="text-ink">Admin · Librarian · User</span>
        </div>
        <div className="border-l border-rule px-5 py-2.5">
          <span className="text-ink-muted">Auth · </span>
          <span className="text-ink">JWT + bcrypt</span>
        </div>
      </div>
    </div>
  );
}

function CircuitBreakerPlate() {
  return (
    <div className="flex h-full flex-col justify-between">
      <PlateHeader left="POST /payment · Persistent FSM" right="15 / 15 tests passing" />

      <div className="flex flex-1 flex-col justify-center px-5 py-5 sm:px-6 sm:py-6">
        <p className="mb-3 font-mono text-[9.5px] tracking-[0.12em] text-ink-muted uppercase">
          MongoDB-Persisted State Transition Diagram
        </p>

        <svg viewBox="0 0 600 176" className="h-auto w-full" aria-hidden="true">
          {/* CLOSED State */}
          <rect
            x="16"
            y="44"
            width="148"
            height="68"
            fill="var(--bg-canvas)"
            stroke="var(--text-primary)"
            strokeWidth="1.2"
          />
          <text
            x="90"
            y="74"
            textAnchor="middle"
            fill="var(--text-primary)"
            fontSize="13"
            fontWeight="500"
            fontFamily="IBM Plex Mono, monospace"
          >
            CLOSED
          </text>
          <text
            x="90"
            y="94"
            textAnchor="middle"
            fill="var(--text-muted)"
            fontSize="9.5"
            fontFamily="IBM Plex Mono, monospace"
          >
            normal traffic
          </text>

          {/* OPEN State */}
          <rect
            x="226"
            y="44"
            width="148"
            height="68"
            fill="var(--bg-linen)"
            stroke="var(--accent)"
            strokeWidth="1.4"
          />
          <text
            x="300"
            y="74"
            textAnchor="middle"
            fill="var(--accent)"
            fontSize="13"
            fontWeight="500"
            fontFamily="IBM Plex Mono, monospace"
          >
            OPEN
          </text>
          <text
            x="300"
            y="94"
            textAnchor="middle"
            fill="var(--text-secondary)"
            fontSize="9.5"
            fontFamily="IBM Plex Mono, monospace"
          >
            fail-fast shed
          </text>

          {/* HALF_OPEN State */}
          <rect
            x="436"
            y="44"
            width="148"
            height="68"
            fill="var(--bg-canvas)"
            stroke="var(--rule-strong)"
            strokeWidth="1.2"
            strokeDasharray="4 3"
          />
          <text
            x="510"
            y="74"
            textAnchor="middle"
            fill="var(--text-primary)"
            fontSize="12.5"
            fontWeight="500"
            fontFamily="IBM Plex Mono, monospace"
          >
            HALF_OPEN
          </text>
          <text
            x="510"
            y="94"
            textAnchor="middle"
            fill="var(--text-muted)"
            fontSize="9.5"
            fontFamily="IBM Plex Mono, monospace"
          >
            3 probe requests
          </text>

          {/* CLOSED -> OPEN arrow */}
          <line x1="164" y1="78" x2="224" y2="78" stroke="var(--accent)" strokeWidth="1.2" />
          <polyline points="218,73 224,78 218,83" fill="none" stroke="var(--accent)" strokeWidth="1.2" />
          <text
            x="195"
            y="34"
            textAnchor="middle"
            fill="var(--text-secondary)"
            fontSize="9"
            fontFamily="IBM Plex Mono, monospace"
          >
            5 fails / 50% (60s)
          </text>
          <line x1="195" y1="39" x2="195" y2="74" stroke="var(--rule)" strokeDasharray="2 2" />

          {/* OPEN -> HALF_OPEN arrow */}
          <line x1="374" y1="78" x2="434" y2="78" stroke="var(--text-primary)" strokeWidth="1.1" />
          <polyline points="428,73 434,78 428,83" fill="none" stroke="var(--text-primary)" strokeWidth="1.1" />
          <text
            x="405"
            y="34"
            textAnchor="middle"
            fill="var(--text-secondary)"
            fontSize="9"
            fontFamily="IBM Plex Mono, monospace"
          >
            30s cooldown
          </text>
          <line x1="405" y1="39" x2="405" y2="74" stroke="var(--rule)" strokeDasharray="2 2" />

          {/* HALF_OPEN -> CLOSED recovery loop */}
          <path
            d="M 510 112 L 510 148 L 90 148 L 90 114"
            fill="none"
            stroke="var(--text-primary)"
            strokeWidth="1.1"
          />
          <polyline points="85,120 90,114 95,120" fill="none" stroke="var(--text-primary)" strokeWidth="1.1" />
          <text
            x="300"
            y="166"
            textAnchor="middle"
            fill="var(--text-secondary)"
            fontSize="9.5"
            fontFamily="IBM Plex Mono, monospace"
          >
            3 / 3 probes succeed → reset window &amp; close circuit
          </text>
        </svg>
      </div>

      <div className="grid grid-cols-3 border-t border-rule font-mono text-[10px]">
        {[
          { k: 'Window', v: '60,000 ms' },
          { k: 'Endpoints', v: '12 REST + /metrics' },
          { k: 'Backing Store', v: 'MongoDB FSM' },
        ].map((item, idx) => (
          <div
            key={item.k}
            className={cn(
              'px-4 py-2.5 sm:px-5',
              idx > 0 && 'border-l border-rule'
            )}
          >
            <span className="block text-ink-muted">{item.k}</span>
            <span className="text-ink tabular-nums">{item.v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function CareerForgePlate() {
  const weights = [
    { label: 'Keyword match', pct: 40, accent: true },
    { label: 'Section structure', pct: 20, accent: false },
    { label: 'Action verbs', pct: 15, accent: false },
    { label: 'Formatting', pct: 15, accent: false },
    { label: 'Information density', pct: 10, accent: false },
  ];

  const rubric = ['Accuracy', 'Clarity', 'Confidence', 'Completeness', 'Depth'];

  return (
    <div className="flex h-full flex-col justify-between">
      <PlateHeader left="atsScorer.js · Weighted Rubric" right="15 REST endpoints" />

      <div className="grid flex-1 grid-cols-1 gap-6 px-5 py-5 sm:grid-cols-12 sm:px-6 sm:py-6">
        <div className="flex flex-col justify-center sm:col-span-8">
          <p className="mb-3 font-mono text-[9.5px] tracking-[0.12em] text-ink-muted uppercase">
            Deterministic ATS Score Weighting (100%)
          </p>
          <div className="space-y-3">
            {weights.map((w) => (
              <div key={w.label}>
                <div className="mb-1 flex items-baseline justify-between font-mono text-[11px]">
                  <span className="text-ink-secondary">{w.label}</span>
                  <span className="tabular-nums text-ink">{w.pct}%</span>
                </div>
                <div className="h-2 w-full bg-linen">
                  <div
                    className={cn(
                      'h-full transition-transform duration-500',
                      w.accent ? 'bg-accent' : 'bg-ink'
                    )}
                    style={{ width: `${(w.pct / 40) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-center border-t border-rule pt-4 sm:col-span-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
          <p className="mb-3 font-mono text-[9.5px] tracking-[0.12em] text-ink-muted uppercase">
            Interview Rubric
          </p>
          <ol className="divide-y divide-rule border-y border-rule">
            {rubric.map((item, i) => (
              <li
                key={item}
                className="flex items-center justify-between py-2 font-mono text-[11px]"
              >
                <span className="text-ink">{item}</span>
                <span className="tabular-nums text-ink-muted">0{i + 1}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="grid grid-cols-2 border-t border-rule font-mono text-[10px]">
        <div className="px-5 py-2.5">
          <span className="text-ink-muted">Parser · </span>
          <span className="text-ink">Multer + pdf-parse</span>
        </div>
        <div className="border-l border-rule px-5 py-2.5">
          <span className="text-ink-muted">Coaching · </span>
          <span className="text-ink">OpenAI gpt-4o-mini</span>
        </div>
      </div>
    </div>
  );
}

const PREVIEW_COMPONENTS: Record<ProjectPreviewType, () => JSX.Element> = {
  edumentor: EduMentorPlate,
  library: LibraryPlate,
  'circuit-breaker': CircuitBreakerPlate,
  careerforge: CareerForgePlate,
};

export interface ProjectPreviewProps {
  previewType: ProjectPreviewType;
  title?: string;
  indexLabel?: string;
  variant?: 'showcase' | 'detail';
  className?: string;
}

export function ProjectPreview({
  previewType,
  title = 'Project architecture plate',
  indexLabel,
  variant = 'showcase',
  className,
}: ProjectPreviewProps) {
  const PreviewBody = PREVIEW_COMPONENTS[previewType];

  return (
    <figure className={cn('w-full', className)}>
      <div
        role="img"
        aria-label={`${title} technical architecture diagram`}
        className={cn(
          'plate-grid-bg relative overflow-hidden border border-rule bg-plate transition-colors duration-300 group-hover:border-rule-strong',
          variant === 'detail' ? 'min-h-[260px]' : 'min-h-[250px] sm:aspect-[16/10]'
        )}
      >
        <div className="relative z-10 h-full">
          {PreviewBody ? (
            <PreviewBody />
          ) : (
            <div className="flex h-full items-center justify-center p-6 font-mono text-xs text-ink-muted">
              Architecture diagram unavailable
            </div>
          )}
        </div>
      </div>
      {indexLabel && (
        <figcaption className="mt-2.5 flex items-center justify-between font-mono text-[10.5px] tracking-[0.06em] text-ink-muted uppercase">
          <span>
            {indexLabel} — {title}
          </span>
          <span className="transition-colors group-hover:text-accent">
            Inspect spec ↗
          </span>
        </figcaption>
      )}
    </figure>
  );
}

export default ProjectPreview;
