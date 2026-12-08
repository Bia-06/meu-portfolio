import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  X, ArrowUpRight, Github, ChevronLeft, ChevronRight, Sparkles, Cpu, UserRound, Layers, Store, Lock, Laptop,
} from 'lucide-react';
import ProjectMedia from './ProjectMedia';
import { StatusBadge, PlatformBadges } from './Badges';

function Block({ icon: Icon, title, accent, children }) {
  return (
    <div className="min-w-0">
      <h4 className="mb-3 flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-gray-900 dark:text-white">
        <span className="grid h-7 w-7 flex-shrink-0 place-items-center rounded-lg" style={{ background: `${accent}22`, color: accent }}>
          <Icon className="h-4 w-4" />
        </span>
        {title}
      </h4>
      {children}
    </div>
  );
}

function Bullets({ items, accent }) {
  return (
    <ul className="space-y-2">
      {items.map((f) => (
        <li key={f} className="flex gap-2.5 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
          <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full" style={{ background: accent }} />
          <span className="min-w-0">{f}</span>
        </li>
      ))}
    </ul>
  );
}

export default function ProjectModal({ project, language, t, onClose, onPrev, onNext }) {
  const closeRef = useRef(null);
  const panelRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    // Trava a rolagem no <html> (no body quebraria o overflow-x: clip)
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'Tab' && panelRef.current) {
        // Mantém o foco dentro do modal
        const focusables = panelRef.current.querySelectorAll('a[href], button:not([disabled])');
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      root.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      previouslyFocused?.focus?.();
    };
  }, [onClose, onNext, onPrev]);

  // Volta ao topo ao trocar de projeto
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [project.id]);

  const { accent } = project;
  const units = project.links.units;
  const hasActions = project.links.live || project.links.code;
  const navBtn =
    'grid h-10 w-10 place-items-center rounded-full text-gray-600 hover:bg-black/5 dark:text-gray-300 dark:hover:bg-white/10';

  return createPortal(
    <div
      className="fixed inset-0 z-[60] flex justify-center sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="absolute inset-0 bg-ink-950/70 backdrop-blur-md animate-fade-up"
        style={{ animationDuration: '0.3s' }}
        onClick={onClose}
      />

      <div
        ref={panelRef}
        className="relative flex h-[100dvh] w-full max-w-4xl flex-col overflow-hidden bg-[#faf7ff] shadow-2xl animate-scale-in sm:h-auto sm:max-h-[90vh] sm:rounded-3xl sm:border sm:border-white/10 dark:bg-ink-850"
      >
        {/* Cabeçalho fixo */}
        <div className="flex flex-shrink-0 items-center justify-between gap-3 border-b border-black/5 px-3 py-2 pt-[max(0.5rem,env(safe-area-inset-top))] sm:px-6 sm:py-3 dark:border-white/10">
          <div className="flex min-w-0 items-center gap-2 pl-1">
            <span
              className="h-2.5 w-2.5 flex-shrink-0 rounded-full"
              style={{ background: accent, boxShadow: `0 0 12px ${accent}` }}
            />
            <span className="truncate font-mono text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">
              {project.type[language]}
            </span>
          </div>
          <div className="flex flex-shrink-0 items-center gap-1">
            <button onClick={onPrev} className={navBtn} aria-label={language === 'pt' ? 'Projeto anterior' : 'Previous project'}>
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button onClick={onNext} className={navBtn} aria-label={language === 'pt' ? 'Próximo projeto' : 'Next project'}>
              <ChevronRight className="h-5 w-5" />
            </button>
            <button
              ref={closeRef}
              onClick={onClose}
              className="ml-1 grid h-10 w-10 place-items-center rounded-full bg-black/5 text-gray-700 hover:bg-black/10 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
              aria-label={t.close}
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Conteúdo rolável */}
        <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <div key={project.id} className="animate-fade-up break-words p-5 pb-8 sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge project={project} language={language} />
              {project.year && (
                <span className="chip border-gray-200 font-mono text-gray-600 dark:border-white/10 dark:text-gray-400">
                  {project.year}
                </span>
              )}
            </div>
            <h3
              id="project-modal-title"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl dark:text-white"
            >
              {project.title}
              {project.subtitle && (
                <span className="block text-lg font-medium text-gray-500 sm:ml-2 sm:inline sm:text-xl">
                  · {project.subtitle[language]}
                </span>
              )}
            </h3>
            <p className="mt-2 text-base font-medium sm:text-lg" style={{ color: accent }}>
              {project.tagline[language]}
            </p>
            <div className="mt-4">
              <PlatformBadges platforms={project.platforms} accent={accent} />
            </div>

            <div className="mt-6">
              <ProjectMedia key={project.id} project={project} language={language} compact interactive />
              {(project.media.kind === 'phone' || project.media.kind === 'terminal') && (
                <p className="mt-2 text-center text-xs text-gray-500 dark:text-gray-400">{t.demoLabel}</p>
              )}
            </div>

            <p className="mt-6 leading-relaxed text-gray-700 dark:text-gray-300">{project.description[language]}</p>

            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
              <Block icon={Sparkles} title={t.features} accent={accent}>
                <Bullets items={project.features[language]} accent={accent} />
              </Block>

              <div className="min-w-0 space-y-8">
                <Block icon={Cpu} title={t.highlights} accent={accent}>
                  <Bullets items={project.highlights[language]} accent={accent} />
                </Block>

                <Block icon={UserRound} title={t.role} accent={accent}>
                  <p
                    className="rounded-2xl border-l-4 py-2 pl-4 pr-3 text-sm leading-relaxed text-gray-700 dark:text-gray-300"
                    style={{ borderColor: accent, background: `${accent}12` }}
                  >
                    {project.role[language]}
                  </p>
                </Block>
              </div>
            </div>

            <div className="mt-8">
              <Block icon={Layers} title={t.stack} accent={accent}>
                <ul className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <li
                      key={tech}
                      className="chip font-mono"
                      style={{ borderColor: `${accent}55`, background: `${accent}14`, color: 'inherit' }}
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </Block>
            </div>

            {units && (
              <div className="mt-8">
                <Block icon={Store} title={t.units} accent={accent}>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {units.map((u) =>
                      u.url ? (
                        <a
                          key={u.name}
                          href={u.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center justify-between gap-2 rounded-xl border border-gray-200 bg-white/70 px-4 py-3 text-sm font-semibold text-gray-800 transition-all hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/5 dark:text-white"
                        >
                          {u.name}
                          <ArrowUpRight
                            className="h-4 w-4 flex-shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            style={{ color: accent }}
                          />
                        </a>
                      ) : (
                        <span
                          key={u.name}
                          className="flex items-center justify-between gap-2 rounded-xl border border-dashed border-gray-300 px-4 py-3 text-sm font-semibold text-gray-400 dark:border-white/15 dark:text-gray-500"
                        >
                          {u.name}
                          <span className="text-xs font-normal">{t.soon}</span>
                        </span>
                      )
                    )}
                  </div>
                </Block>
              </div>
            )}

            {(project.privateProject || project.localOnly) && (
              <p className="mt-8 flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                {project.localOnly ? <Laptop className="h-3.5 w-3.5 flex-shrink-0" /> : <Lock className="h-3.5 w-3.5 flex-shrink-0" />}
                {project.localOnly ? t.localNote : t.privateNote}
              </p>
            )}
          </div>
        </div>

        {/* Barra de ações fixa (sempre visível, inclusive no celular) */}
        {hasActions && (
          <div className="flex flex-shrink-0 gap-2 border-t border-black/5 bg-[#faf7ff]/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl sm:justify-end sm:px-6 dark:border-white/10 dark:bg-ink-850/95">
            {project.links.code && (
              <a
                href={project.links.code}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost flex-1 px-4 py-3 text-sm sm:flex-none"
              >
                <Github className="h-4 w-4" /> {t.viewCode}
              </a>
            )}
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:-translate-y-0.5 sm:flex-none"
                style={{ background: `linear-gradient(135deg, ${accent}, #c026d3)` }}
              >
                {project.liveLabel ? project.liveLabel[language] : t.viewProject}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
