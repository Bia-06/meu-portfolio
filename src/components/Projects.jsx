import React, { useCallback, useMemo, useState } from 'react';
import { useSettings } from '../context/SettingsContext';
import { projects } from '../data/projects';
import SectionHeading from './SectionHeading';
import Reveal from './fx/Reveal';
import ProjectShowcase from './projects/ProjectShowcase';
import ProjectModal from './projects/ProjectModal';

const FILTERS = ['all', 'web', 'mobile', 'system', 'data'];

export default function Projects() {
  const { t, language } = useSettings();
  const p = t.projects;
  const [filter, setFilter] = useState('all');
  const [openId, setOpenId] = useState(null);

  const visible = useMemo(
    () => (filter === 'all' ? projects : projects.filter((pr) => pr.categories.includes(filter))),
    [filter]
  );

  const counts = useMemo(
    () =>
      Object.fromEntries(
        FILTERS.map((f) => [f, f === 'all' ? projects.length : projects.filter((pr) => pr.categories.includes(f)).length])
      ),
    []
  );

  // Navegação no modal percorre os projetos visíveis no filtro atual
  const openIndex = visible.findIndex((pr) => pr.id === openId);
  const close = useCallback(() => setOpenId(null), []);
  const go = useCallback(
    (dir) =>
      setOpenId((id) => {
        const i = visible.findIndex((pr) => pr.id === id);
        return visible[(i + dir + visible.length) % visible.length].id;
      }),
    [visible]
  );
  const prev = useCallback(() => go(-1), [go]);
  const next = useCallback(() => go(1), [go]);

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      {/* Faixa de destaque atrás da seção */}
      <div className="pointer-events-none absolute inset-x-0 top-40 -z-10 h-[60%] bg-gradient-to-b from-transparent via-purple-500/[0.06] to-transparent" />

      <div className="container-x">
        <SectionHeading
          index="03"
          eyebrow={p.eyebrow}
          title={p.title}
          highlight={p.titleHighlight}
          subtitle={p.subtitle}
        />

        {/* Filtros */}
        <Reveal className="mb-16 flex justify-center sm:mb-20">
          <div
            role="tablist"
            aria-label={p.eyebrow}
            className="glass flex max-w-full flex-wrap justify-center gap-1 rounded-2xl p-1.5"
          >
            {FILTERS.map((f) => {
              const active = filter === f;
              return (
                <button
                  key={f}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f)}
                  className={`relative flex flex-shrink-0 items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-300 ${
                    active
                      ? 'bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-lg shadow-fuchsia-500/30'
                      : 'text-gray-600 hover:bg-purple-100/70 hover:text-purple-700 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-white'
                  }`}
                >
                  {p.filters[f]}
                  <span
                    className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                      active ? 'bg-white/20' : 'bg-gray-200/70 dark:bg-white/10'
                    }`}
                  >
                    {counts[f]}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div key={filter} className="space-y-24 sm:space-y-32">
          {visible.map((project, i) => (
            <ProjectShowcase
              key={project.id}
              project={project}
              index={i}
              language={language}
              t={p}
              onOpen={() => setOpenId(project.id)}
            />
          ))}
        </div>

        <p className="mt-20 text-center font-mono text-xs uppercase tracking-[0.25em] text-gray-500 dark:text-gray-400">
          {p.count(visible.length)}
        </p>
      </div>

      {openIndex >= 0 && (
        <ProjectModal
          project={visible[openIndex]}
          language={language}
          t={p}
          onClose={close}
          onPrev={prev}
          onNext={next}
        />
      )}
    </section>
  );
}
