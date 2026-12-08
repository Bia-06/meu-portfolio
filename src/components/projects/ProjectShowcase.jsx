import React from 'react';
import { ArrowUpRight, Github, Plus, Check, Lock, Laptop } from 'lucide-react';
import { useTilt } from '../../hooks/useTilt';
import Reveal from '../fx/Reveal';
import ProjectMedia from './ProjectMedia';
import { StatusBadge, PlatformBadges } from './Badges';

export default function ProjectShowcase({ project, index, language, t, onOpen }) {
  const tilt = useTilt(6);
  const reversed = index % 2 === 1;
  const { accent } = project;
  const number = String(index + 1).padStart(2, '0');
  const features = project.features[language].slice(0, 3);
  const live = project.links.live;

  return (
    <article className="group/card relative grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-14">
      {/* Mídia */}
      <Reveal className={`min-w-0 ${reversed ? 'lg:order-2' : ''}`}>
        <div className="[perspective:1400px]">
          <button
            type="button"
            {...tilt}
            onClick={onOpen}
            aria-label={`${t.details}: ${project.title}`}
            className="relative block w-full rounded-3xl text-left transition-transform duration-300 ease-out [transform-style:preserve-3d]"
            style={{ transform: 'rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))' }}
          >
            <ProjectMedia project={project} language={language} />
            <span
              className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
              style={{ background: `radial-gradient(500px circle at var(--mx) var(--my), ${accent}22, transparent 45%)` }}
            />
            <span className="absolute bottom-4 right-4 flex translate-y-2 items-center gap-1.5 rounded-full bg-black/70 px-3 py-1.5 text-xs font-semibold text-white opacity-0 backdrop-blur transition-all duration-300 group-hover/card:translate-y-0 group-hover/card:opacity-100">
              <Plus className="h-3.5 w-3.5" /> {t.details}
            </span>
          </button>
        </div>
      </Reveal>

      {/* Conteúdo */}
      <div className={`relative min-w-0 break-words ${reversed ? 'lg:order-1' : ''}`}>
        <Reveal>
          <div className="flex flex-wrap items-center gap-3">
            <span
              className="font-display text-6xl font-bold leading-none text-transparent sm:text-7xl"
              style={{ WebkitTextStroke: `1.5px ${accent}` }}
              aria-hidden="true"
            >
              {number}
            </span>
            <div className="flex min-w-0 flex-col items-start gap-1.5">
              <StatusBadge project={project} language={language} />
              <span className="font-mono text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">
                {project.type[language]}
                {project.year && ` · ${project.year}`}
              </span>
            </div>
          </div>
          <div className="mt-4">
            <PlatformBadges platforms={project.platforms} accent={accent} />
          </div>
        </Reveal>

        <Reveal delay={80}>
          <h3 className="mt-5 font-display text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
            {project.title}
            {project.subtitle && (
              <span className="ml-2 text-lg font-medium text-gray-500 dark:text-gray-400">· {project.subtitle[language]}</span>
            )}
          </h3>
          <p className="mt-2 text-lg font-medium" style={{ color: accent }}>
            {project.tagline[language]}
          </p>
        </Reveal>

        <Reveal delay={140}>
          <p className="mt-4 leading-relaxed text-gray-600 dark:text-gray-400">{project.description[language]}</p>
        </Reveal>

        <Reveal delay={200}>
          <ul className="mt-5 space-y-2">
            {features.map((f) => (
              <li key={f} className="flex gap-3 text-sm text-gray-700 dark:text-gray-300">
                <span
                  className="mt-0.5 grid h-5 w-5 flex-shrink-0 place-items-center rounded-full"
                  style={{ background: `${accent}22`, color: accent }}
                >
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                {f}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={260}>
          <ul className="mt-6 flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <li
                key={tech}
                className="chip border-gray-200 bg-white/60 font-mono text-gray-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-gray-300"
              >
                {tech}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={320}>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            {live && (
              <a
                href={live}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
                style={{ background: `linear-gradient(135deg, ${accent}, #c026d3)`, boxShadow: `0 10px 25px -10px ${accent}` }}
              >
                {project.liveLabel ? project.liveLabel[language] : t.viewProject}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
              </a>
            )}
            {project.links.code && (
              <a
                href={project.links.code}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost px-5 py-2.5 text-sm"
              >
                <Github className="h-4 w-4" /> {t.viewCode}
              </a>
            )}
            {project.links.units
              ?.filter((u) => u.url)
              .map((u) => (
                <a
                  key={u.name}
                  href={u.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5"
                  style={{ background: `linear-gradient(135deg, ${accent}, #c026d3)`, boxShadow: `0 10px 25px -12px ${accent}` }}
                >
                  {u.name}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
                </a>
              ))}
            <button type="button" onClick={onOpen} className="btn-ghost px-5 py-2.5 text-sm">
              <Plus className="h-4 w-4" /> {t.details}
            </button>
          </div>

          {(project.privateProject || project.localOnly) && (
            <p className="mt-4 flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
              {project.localOnly ? <Laptop className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
              {project.localOnly ? t.localNote : t.privateNote}
            </p>
          )}
        </Reveal>
      </div>
    </article>
  );
}
