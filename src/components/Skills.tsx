import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code2, Cpu, Database, Layers, Layout, Server, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolioData.ts';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe.ts';
import { useTheme } from '../hooks/useTheme.ts';
import { cn } from '../utils/cn.ts';

gsap.registerPlugin(ScrollTrigger);

const CATEGORY_ICONS: Record<SkillCategory['iconName'], typeof Code2> = {
  Code2,
  Layout,
  Server,
  Database,
  Wrench,
  Cpu,
};

interface ConstellationNodePos {
  id: string;
  label: string;
  x: number;
  y: number;
  layer: string;
}

const CONSTELLATION_NODES: ConstellationNodePos[] = [
  { id: 'languages', label: 'Programming', x: 145, y: 78, layer: '01 · Core Syntax' },
  { id: 'frontend', label: 'Frontend', x: 500, y: 78, layer: '02 · Interface' },
  { id: 'backend', label: 'Backend', x: 500, y: 242, layer: '03 · API & Auth' },
  { id: 'databases', label: 'Database', x: 855, y: 78, layer: '04 · Persistence' },
  { id: 'core-cs', label: 'Core CS', x: 145, y: 242, layer: '05 · Foundations' },
  { id: 'tools', label: 'Tools', x: 855, y: 242, layer: '06 · Delivery' },
];

interface ConstellationEdge {
  id: string;
  from: string;
  to: string;
  path: string;
}

const CONSTELLATION_EDGES: ConstellationEdge[] = [
  { id: 'languages-frontend', from: 'languages', to: 'frontend', path: 'M 255 78 C 330 78, 345 78, 390 78' },
  { id: 'languages-backend', from: 'languages', to: 'backend', path: 'M 255 96 C 325 140, 340 218, 390 236' },
  { id: 'languages-core-cs', from: 'languages', to: 'core-cs', path: 'M 145 112 L 145 208' },
  { id: 'frontend-backend', from: 'frontend', to: 'backend', path: 'M 500 112 L 500 208' },
  { id: 'backend-databases', from: 'backend', to: 'databases', path: 'M 610 236 C 680 216, 695 128, 745 92' },
  { id: 'frontend-databases', from: 'frontend', to: 'databases', path: 'M 610 78 C 665 78, 690 78, 745 78' },
  { id: 'core-cs-backend', from: 'core-cs', to: 'backend', path: 'M 255 242 L 390 242' },
  { id: 'databases-tools', from: 'databases', to: 'tools', path: 'M 855 112 L 855 208' },
  { id: 'backend-tools', from: 'backend', to: 'tools', path: 'M 610 242 L 745 242' },
];

const SKILL_CONNECTIONS: Record<string, string[]> = {
  Java: ['Object-Oriented Programming', 'Data Structures & Algorithms', 'MySQL', 'System Design', 'Git'],
  JavaScript: ['React.js', 'Node.js', 'Express.js', 'REST APIs', 'MongoDB', 'Mongoose ODM', 'Tailwind CSS', 'JWT & RBAC'],
  Python: ['REST APIs', 'Data Structures & Algorithms', 'Object-Oriented Programming', 'MongoDB', 'Docker'],
  C: ['Data Structures & Algorithms', 'Operating Systems', 'Computer Networks'],
  HTML: ['CSS', 'React.js', 'Tailwind CSS'],
  CSS: ['HTML', 'React.js', 'Tailwind CSS'],
  'React.js': ['JavaScript', 'HTML', 'CSS', 'Tailwind CSS', 'REST APIs', 'JWT & RBAC'],
  'Tailwind CSS': ['HTML', 'CSS', 'React.js', 'JavaScript'],
  'Node.js': ['JavaScript', 'Express.js', 'REST APIs', 'MongoDB', 'Mongoose ODM', 'JWT & RBAC', 'Docker'],
  'Express.js': ['JavaScript', 'Node.js', 'REST APIs', 'MongoDB', 'Mongoose ODM', 'JWT & RBAC'],
  'REST APIs': ['JavaScript', 'Python', 'Node.js', 'Express.js', 'Postman', 'React.js', 'JWT & RBAC'],
  'JWT & RBAC': ['Node.js', 'Express.js', 'REST APIs', 'React.js', 'MongoDB'],
  MongoDB: ['JavaScript', 'Python', 'Node.js', 'Express.js', 'Mongoose ODM', 'Query Optimization', 'DBMS'],
  MySQL: ['Java', 'DBMS', 'Query Optimization', 'System Design'],
  'Mongoose ODM': ['JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'Query Optimization'],
  'Query Optimization': ['MongoDB', 'MySQL', 'Mongoose ODM', 'DBMS', 'Data Structures & Algorithms'],
  Git: ['GitHub', 'Java', 'JavaScript', 'Python', 'Docker'],
  GitHub: ['Git', 'AWS', 'Docker'],
  Postman: ['REST APIs', 'Express.js', 'JWT & RBAC'],
  AWS: ['Docker', 'GitHub', 'System Design', 'Computer Networks'],
  Docker: ['Node.js', 'Python', 'Git', 'GitHub', 'AWS', 'Operating Systems'],
  'Data Structures & Algorithms': ['Java', 'JavaScript', 'Python', 'C', 'Query Optimization', 'System Design'],
  'Object-Oriented Programming': ['Java', 'Python', 'System Design'],
  DBMS: ['MongoDB', 'MySQL', 'Query Optimization', 'System Design'],
  'Operating Systems': ['C', 'Docker', 'System Design'],
  'Computer Networks': ['C', 'REST APIs', 'AWS', 'System Design'],
  'System Design': ['Java', 'Node.js', 'MySQL', 'DBMS', 'Operating Systems', 'Computer Networks', 'AWS'],
};

const CATEGORY_NEIGHBORS: Record<string, string[]> = {
  languages: ['frontend', 'backend', 'core-cs'],
  frontend: ['languages', 'backend', 'databases'],
  backend: ['languages', 'frontend', 'databases', 'core-cs', 'tools'],
  databases: ['frontend', 'backend', 'tools'],
  'core-cs': ['languages', 'backend'],
  tools: ['backend', 'databases'],
};

/**
 * Interactive Technology Ecosystem (#skills) pairing an SVG Architecture Constellation
 * on desktop with interactive capability clusters across all viewports.
 */
export function Skills() {
  const prefersReducedMotion = useReducedMotionSafe();
  const { isDark } = useTheme();
  const sectionRef = useRef<HTMLElement>(null);
  const cardsGridRef = useRef<HTMLDivElement>(null);

  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const [pinnedCategory, setPinnedCategory] = useState<string | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  const activeLayerCategory = pinnedCategory ?? hoveredCategory;

  const skillToCategory = useMemo(() => {
    const map = new Map<string, string>();
    for (const cat of SKILL_CATEGORIES) {
      for (const item of cat.items) {
        map.set(item.name, cat.id);
      }
    }
    return map;
  }, []);

  const activeCategoryIds = useMemo(() => {
    const set = new Set<string>();
    if (selectedSkill) {
      const originCat = skillToCategory.get(selectedSkill);
      if (originCat) set.add(originCat);
      for (const rel of SKILL_CONNECTIONS[selectedSkill] ?? []) {
        const relCat = skillToCategory.get(rel);
        if (relCat) set.add(relCat);
      }
      return set;
    }

    if (activeLayerCategory) {
      set.add(activeLayerCategory);
      for (const neighbor of CATEGORY_NEIGHBORS[activeLayerCategory] ?? []) {
        set.add(neighbor);
      }
    }
    return set;
  }, [activeLayerCategory, selectedSkill, skillToCategory]);

  const highlightedSkills = useMemo(() => {
    if (!selectedSkill) return new Set<string>();
    return new Set<string>([selectedSkill, ...(SKILL_CONNECTIONS[selectedSkill] ?? [])]);
  }, [selectedSkill]);

  const hasActiveFilter = Boolean(selectedSkill || activeLayerCategory);

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current || !cardsGridRef.current) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const cards = cardsGridRef.current?.querySelectorAll<HTMLElement>('[data-skill-card]');
      if (!cards || cards.length === 0) return;

      gsap.fromTo(
        cards,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const isEdgeHighlighted = (edge: ConstellationEdge): boolean => {
    if (!hasActiveFilter) return false;
    if (selectedSkill) {
      return activeCategoryIds.has(edge.from) && activeCategoryIds.has(edge.to);
    }
    if (activeLayerCategory) {
      return edge.from === activeLayerCategory || edge.to === activeLayerCategory;
    }
    return false;
  };

  return (
    <section
      id="skills"
      ref={sectionRef}
      aria-labelledby="skills-heading"
      className="relative scroll-mt-20 border-b border-border-subtle py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface px-3.5 py-1 font-mono text-[11px] tracking-[0.18em] text-ink-secondary uppercase">
              <Layers className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>02 · Technology Ecosystem</span>
            </div>

            <h2
              id="skills-heading"
              className="display-section mt-4 text-3xl text-ink sm:text-5xl"
            >
              Architecture &amp; Stack.
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
              An interconnected engineering stack across systems languages, interfaces, APIs,
              persistence, and CS fundamentals. Hover or select any node to trace dependencies.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {selectedSkill || pinnedCategory ? (
              <button
                type="button"
                onClick={() => {
                  setSelectedSkill(null);
                  setPinnedCategory(null);
                }}
                className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/15 px-3.5 py-1.5 font-mono text-xs text-accent-glow transition-colors hover:bg-accent/25"
              >
                <span>
                  Tracing: <strong className="text-ink">{selectedSkill ?? pinnedCategory}</strong>
                </span>
                <span className="text-ink-dim">· Reset</span>
              </button>
            ) : (
              <span className="font-mono text-xs text-ink-dim">
                Select or hover any capability to illuminate links
              </span>
            )}
          </div>
        </div>

        {/* Desktop Interactive SVG Architecture Constellation */}
        <div
          data-shadow-inflect
          className="surface-panel mt-10 hidden rounded-2xl p-6 lg:block"
        >
          <div className="mb-3 flex items-center justify-between border-b border-border-subtle pb-3">
            <span className="font-mono text-[11px] tracking-widest text-ink-dim uppercase">
              Interactive Dependency Graph · 6 Architectural Layers
            </span>
            <span
              role="status"
              aria-live="polite"
              className="font-mono text-[11px] text-ink-secondary"
            >
              {selectedSkill
                ? `${highlightedSkills.size - 1} cross-layer links active`
                : pinnedCategory
                  ? `Layer pinned: ${pinnedCategory}`
                  : hoveredCategory
                    ? `Layer focused: ${hoveredCategory}`
                    : 'Hover nodes or click tags below'}
            </span>
          </div>

          <p className="sr-only" role="status" aria-live="polite">
            {selectedSkill
              ? `Tracing ${selectedSkill}: ${highlightedSkills.size - 1} connected technologies across ${activeCategoryIds.size} architectural layers.`
              : pinnedCategory
                ? `Pinned ${pinnedCategory} layer and its connected dependencies.`
                : hoveredCategory
                  ? `Inspecting ${hoveredCategory} layer and its connected dependencies.`
                  : ''}
          </p>

          <div className="relative h-[320px] w-full">
            <svg
              viewBox="0 0 1000 320"
              className="h-full w-full"
              role="img"
              aria-label="Interactive technology ecosystem architecture diagram connecting Programming, Frontend, Backend, Database, Core CS, and Tools"
            >
              {CONSTELLATION_EDGES.map((edge) => {
                const active = isEdgeHighlighted(edge);
                return (
                  <path
                    key={edge.id}
                    d={edge.path}
                    fill="none"
                    stroke={active ? 'var(--accent-cobalt-glow)' : 'var(--svg-line-idle)'}
                    strokeWidth={active ? 2.2 : 1.15}
                    strokeDasharray={active ? undefined : '4 5'}
                    className={cn(
                      'transition-all duration-300',
                      hasActiveFilter && !active && 'opacity-25'
                    )}
                  />
                );
              })}

              {CONSTELLATION_NODES.map((node) => {
                const isPinned = pinnedCategory === node.id;
                const isFocused =
                  (activeLayerCategory !== null && activeLayerCategory === node.id) ||
                  activeCategoryIds.has(node.id);
                const dimmed = hasActiveFilter && !isFocused;

                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.x}, ${node.y})`}
                    onMouseEnter={() => setHoveredCategory(node.id)}
                    onMouseLeave={() => setHoveredCategory(null)}
                    onFocus={() => setHoveredCategory(node.id)}
                    onBlur={() => setHoveredCategory(null)}
                    onClick={() => {
                      setSelectedSkill(null);
                      setPinnedCategory((prev) => (prev === node.id ? null : node.id));
                    }}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        setSelectedSkill(null);
                        setPinnedCategory((prev) => (prev === node.id ? null : node.id));
                      } else if (event.key === 'Escape') {
                        event.preventDefault();
                        setHoveredCategory(null);
                        setPinnedCategory(null);
                        setSelectedSkill(null);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-pressed={isPinned}
                    aria-label={`Inspect ${node.label} dependencies`}
                    className="cursor-pointer focus:outline-none [&:focus-visible_rect]:stroke-[2.5px]"
                  >
                    <rect
                      x={-110}
                      y={-34}
                      width={220}
                      height={68}
                      rx={14}
                      fill={
                        isFocused
                          ? isDark
                            ? '#171a2b'
                            : '#e6ecff'
                          : 'var(--bg-elevated)'
                      }
                      stroke={
                        isFocused
                          ? 'var(--accent-cobalt)'
                          : isDark
                            ? 'rgba(243, 241, 235, 0.14)'
                            : 'rgba(11, 11, 15, 0.16)'
                      }
                      strokeWidth={isFocused ? 1.8 : 1}
                      opacity={dimmed ? 0.42 : 1}
                    />
                    <text
                      x={0}
                      y={-6}
                      textAnchor="middle"
                      fill="var(--text-secondary)"
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                      opacity={dimmed ? 0.45 : 1}
                    >
                      {node.layer}
                    </text>
                    <text
                      x={0}
                      y={16}
                      textAnchor="middle"
                      fill="var(--text-primary)"
                      fontSize="14.5"
                      fontWeight="600"
                      fontFamily="Space Grotesk, sans-serif"
                      opacity={dimmed ? 0.45 : 1}
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* 6 Capability Cluster Cards */}
        <div
          ref={cardsGridRef}
          className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.iconName] ?? Code2;
            const isCategoryActive = activeCategoryIds.has(category.id);
            const isDimmed = hasActiveFilter && !isCategoryActive;

            return (
              <article
                key={category.id}
                data-skill-card
                data-shadow-inflect
                onMouseEnter={() => setHoveredCategory(category.id)}
                onMouseLeave={() => setHoveredCategory(null)}
                className={cn(
                  'elevated-card group flex flex-col justify-between rounded-2xl p-6',
                  isCategoryActive &&
                    'border-accent/55 bg-accent/[0.06] dark:bg-[#151726]'
                )}
              >
                <div
                  className={cn(
                    'flex h-full flex-col justify-between transition-opacity duration-200',
                    isDimmed && 'opacity-55'
                  )}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={cn(
                            'inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-surface text-accent-glow transition-colors',
                            isCategoryActive && 'border-accent/50 bg-accent/15 text-ink'
                          )}
                        >
                          <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                        </span>
                        <div>
                          <span className="font-mono text-[10.5px] tracking-widest text-ink-dim">
                            0{index + 1}
                          </span>
                          <h3 className="text-base font-semibold text-ink">
                            {category.title}
                          </h3>
                        </div>
                      </div>

                      <span className="rounded-full border border-border-subtle bg-surface px-2.5 py-0.5 font-mono text-[10.5px] text-ink-dim">
                        {category.items.length}
                      </span>
                    </div>

                    <p className="mt-3.5 text-sm leading-relaxed text-ink-secondary">
                      {category.description}
                    </p>
                  </div>

                  <ul className="mt-5 flex flex-wrap gap-2 border-t border-border-subtle pt-4">
                    {category.items.map((item) => {
                      const isSelected = selectedSkill === item.name;
                      const isLinked = highlightedSkills.has(item.name);
                      return (
                        <li key={item.name}>
                          <button
                            type="button"
                            onClick={() => {
                              setPinnedCategory(null);
                              setSelectedSkill((prev) =>
                                prev === item.name ? null : item.name
                              );
                            }}
                            onMouseEnter={() => {
                              if (!selectedSkill) setHoveredCategory(category.id);
                            }}
                            aria-pressed={isSelected}
                            className={cn(
                              'inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-left text-xs transition-colors',
                              isSelected
                                ? 'border-accent bg-accent/20 text-ink shadow-[0_0_16px_rgba(79,110,255,0.25)]'
                                : isLinked
                                  ? 'border-accent-glow/60 bg-accent/10 text-ink'
                                  : 'border-border-subtle bg-surface text-ink-secondary hover:border-border-hover hover:text-ink'
                            )}
                          >
                            <span className="font-medium">{item.name}</span>
                            {item.note && (
                              <span className="border-l border-border-subtle pl-1.5 font-mono text-[10px] text-ink-dim">
                                {item.note}
                              </span>
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
