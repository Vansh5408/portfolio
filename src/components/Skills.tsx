import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SKILL_CATEGORIES } from '../data/portfolioData.ts';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe.ts';
import { cn } from '../utils/cn.ts';

gsap.registerPlugin(ScrollTrigger);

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

export function Skills() {
  const prefersReducedMotion = useReducedMotionSafe();
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  const skillToCategory = useMemo(() => {
    const map = new Map<string, string>();
    for (const cat of SKILL_CATEGORIES) {
      for (const item of cat.items) {
        map.set(item.name, cat.id);
      }
    }
    return map;
  }, []);

  const highlightedSkills = useMemo(() => {
    if (!selectedSkill) return new Set<string>();
    return new Set<string>([selectedSkill, ...(SKILL_CONNECTIONS[selectedSkill] ?? [])]);
  }, [selectedSkill]);

  const activeCategoryIds = useMemo(() => {
    const set = new Set<string>();
    if (!selectedSkill) return set;
    for (const name of highlightedSkills) {
      const catId = skillToCategory.get(name);
      if (catId) set.add(catId);
    }
    return set;
  }, [selectedSkill, highlightedSkills, skillToCategory]);

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('[data-skill-row]', {
        y: 16,
        opacity: 0,
        duration: 0.55,
        stagger: 0.05,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="skills"
      ref={sectionRef}
      aria-labelledby="skills-heading"
      className="section-band scroll-mt-16 border-y border-rule bg-linen"
    >
      <div className="editorial-container">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="kicker">03 — Technical Stack</p>
            <h2
              id="skills-heading"
              className="display-section-serif mt-3 text-[clamp(2.35rem,4.5vw,3.75rem)] text-ink"
            >
              Languages, systems &amp; <em className="italic text-accent">foundations.</em>
            </h2>
            <p className="mt-4 max-w-[58ch] text-[15px] leading-relaxed text-ink-secondary sm:text-base">
              Select any technology below to trace how it connects across layers of my
              engineering stack.
            </p>
          </div>

          <div className="shrink-0 font-mono text-[11.5px]" role="status" aria-live="polite">
            {selectedSkill ? (
              <div className="flex items-center gap-4 border-b border-accent pb-1">
                <span className="text-ink">
                  {selectedSkill}{' '}
                  <span className="text-ink-muted">
                    ({highlightedSkills.size - 1} links)
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedSkill(null)}
                  className="text-accent underline-offset-4 hover:underline"
                >
                  Clear
                </button>
              </div>
            ) : (
              <span className="text-ink-muted">
                {SKILL_CATEGORIES.length} layers · interactive cross-reference
              </span>
            )}
          </div>
        </div>

        {/* Hairline Typographic Ledger (Zero Card Soup) */}
        <div className="divide-y divide-rule border-y border-rule">
          {SKILL_CATEGORIES.map((category, index) => {
            const hasFilter = Boolean(selectedSkill);
            const isLayerActive = hasFilter && activeCategoryIds.has(category.id);

            return (
              <div
                key={category.id}
                data-skill-row
                className={cn(
                  'grid grid-cols-1 gap-5 py-8 transition-opacity duration-250 lg:grid-cols-12 lg:gap-10 lg:py-9',
                  hasFilter && !isLayerActive && 'opacity-40'
                )}
              >
                {/* Left Column: Index + Layer Title */}
                <div className="flex items-baseline gap-4 lg:col-span-4">
                  <span className="font-mono text-xs tabular-nums text-accent">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-[1.75rem] leading-[1.08] text-ink">
                      {category.title}
                    </h3>
                    <p className="mt-1.5 max-w-[36ch] text-sm leading-relaxed text-ink-secondary">
                      {category.description}
                    </p>
                  </div>
                </div>

                {/* Right Column: Interactive Typographic Technology Matrix */}
                <ul
                  role="list"
                  className="flex flex-wrap items-start gap-x-8 gap-y-4 pl-8 lg:col-span-8 lg:pl-0"
                >
                  {category.items.map((item) => {
                    const isSelected = selectedSkill === item.name;
                    const isLinked = hasFilter && highlightedSkills.has(item.name);
                    const isDimmed = hasFilter && !isLinked;

                    return (
                      <li key={item.name}>
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedSkill((prev) =>
                              prev === item.name ? null : item.name
                            )
                          }
                          aria-pressed={isSelected}
                          className={cn(
                            'group flex flex-col items-start border-b pb-1 text-left transition-[color,border-color,opacity] duration-200',
                            isSelected
                              ? 'border-accent text-accent'
                              : isLinked
                                ? 'border-ink text-ink'
                                : isDimmed
                                  ? 'border-transparent text-ink-muted opacity-35 hover:opacity-80'
                                  : 'border-transparent text-ink hover:border-rule-strong'
                          )}
                        >
                          <span className="text-[15.5px] font-medium leading-snug sm:text-base">
                            {item.name}
                          </span>
                          {item.note && (
                            <span className="font-mono text-[10.5px] text-ink-muted">
                              {item.note}
                            </span>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
