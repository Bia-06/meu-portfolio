import React from 'react';
import { MapPin, Languages, GraduationCap, Rocket, Quote, CodeXml } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import { useTilt } from '../hooks/useTilt';
import SectionHeading from './SectionHeading';
import Reveal from './fx/Reveal';

const ICONS = {
  location: { Icon: MapPin, cls: 'from-sky-500 to-cyan-400' },
  languages: { Icon: Languages, cls: 'from-emerald-500 to-teal-400' },
  education: { Icon: GraduationCap, cls: 'from-purple-600 to-fuchsia-500' },
  availability: { Icon: Rocket, cls: 'from-orange-500 to-pink-500' },
};

function Portrait({ ageLabel }) {
  const tilt = useTilt(12);

  return (
    <div className="relative mx-auto w-full max-w-[340px] [perspective:1000px] sm:max-w-[380px]">
      {/* Halo */}
      <div className="absolute inset-6 rounded-[2rem] bg-gradient-to-br from-purple-500 to-pink-500 opacity-40 blur-3xl" />

      <div
        {...tilt}
        className="group relative transition-transform duration-300 ease-out [transform-style:preserve-3d]"
        style={{ transform: 'rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))' }}
      >
        <div className="conic-border rounded-[2rem] p-[3px]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[calc(2rem-3px)] bg-ink-850">
            <img
              src="/beatriz-foto.jpg"
              alt="Beatriz Pires"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-purple-950/60 via-transparent to-transparent" />
            <div
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{ background: 'radial-gradient(300px circle at var(--mx) var(--my), rgba(255,255,255,0.18), transparent 50%)' }}
            />
            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between">
              <div>
                <p className="font-display text-xl font-bold text-white">Beatriz Pires</p>
                <p className="font-mono text-xs text-white/70">full stack · dev</p>
              </div>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-white/15 text-white backdrop-blur">
                <CodeXml className="h-5 w-5" />
              </span>
            </div>
          </div>
        </div>

        <div
          className="glass absolute -right-4 top-8 rounded-2xl px-4 py-3 shadow-xl animate-float sm:-right-8"
          style={{ transform: 'translateZ(50px)' }}
        >
          <p className="font-display text-2xl font-bold text-gradient">21</p>
          <p className="text-xs text-gray-600 dark:text-gray-400">{ageLabel}</p>
        </div>
      </div>
    </div>
  );
}

export default function About() {
  const { t } = useSettings();
  const a = t.about;

  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading index="01" eyebrow={a.eyebrow} title={a.title} highlight={a.titleHighlight} />

        <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <Portrait ageLabel={a.age} />
          </Reveal>

          <div className="space-y-6">
            <Reveal delay={100}>
              <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-300">{a.p1}</p>
            </Reveal>
            <Reveal delay={180}>
              <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-300">{a.p2}</p>
            </Reveal>

            <Reveal delay={260}>
              <blockquote className="relative overflow-hidden rounded-2xl border-l-4 border-fuchsia-500 bg-gradient-to-r from-purple-500/10 to-transparent py-4 pl-5 pr-14">
                <Quote className="absolute right-3 top-2 h-10 w-10 text-fuchsia-500/15" />
                <p className="font-display text-lg font-semibold text-gray-900 dark:text-white">{a.quote}</p>
              </blockquote>
            </Reveal>

            <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
              {a.info.map((item, i) => {
                const { Icon, cls } = ICONS[item.key];
                return (
                  <Reveal key={item.key} delay={320 + i * 80}>
                    <div className="glass group flex h-full items-center gap-4 rounded-2xl p-4 transition-all duration-300 hover:-translate-y-1 hover:border-fuchsia-400/50 hover:shadow-xl hover:shadow-fuchsia-500/10">
                      <span
                        className={`grid h-12 w-12 flex-shrink-0 place-items-center rounded-xl bg-gradient-to-br ${cls} text-white shadow-lg transition-transform duration-300 group-hover:rotate-[-6deg] group-hover:scale-110`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                          {item.label}
                        </p>
                        <p className="font-semibold text-gray-900 dark:text-white">{item.value}</p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
