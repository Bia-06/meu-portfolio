import React from 'react';
import {
  SiReact, SiJavascript, SiNodedotjs, SiPython, SiMongodb, SiGithub, SiCplusplus, SiFigma,
  SiMysql, SiHtml5, SiCss3, SiTailwindcss, SiTypescript, SiSupabase, SiVite, SiNextdotjs,
  SiAngular, SiIonic, SiExpress, SiPostgresql, SiGit, SiVercel, SiDocker, SiAndroidstudio,
  SiCapacitor, SiSass, SiFramer, SiRadixui, SiPnpm, SiJsonwebtokens, SiSelenium, SiPandas, SiPwa,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import { VscVscode } from 'react-icons/vsc';
import { Layout, Server, Code2, Wrench, Smartphone } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import SectionHeading from './SectionHeading';
import Reveal from './fx/Reveal';

const GROUPS = [
  {
    key: 'frontend',
    Icon: Layout,
    span: 'md:col-span-2',
    skills: [
      { name: 'React', Icon: SiReact, color: '#61dafb' },
      { name: 'Next.js', Icon: SiNextdotjs, color: 'currentColor' },
      { name: 'Angular', Icon: SiAngular, color: '#dd0031' },
      { name: 'Tailwind CSS', Icon: SiTailwindcss, color: '#38bdf8' },
      { name: 'Sass / SCSS', Icon: SiSass, color: '#cc6699' },
      { name: 'HTML', Icon: SiHtml5, color: '#e34f26' },
      { name: 'CSS', Icon: SiCss3, color: '#1572b6' },
      { name: 'Vite', Icon: SiVite, color: '#a855f7' },
      { name: 'Framer Motion', Icon: SiFramer, color: 'currentColor' },
      { name: 'Radix UI', Icon: SiRadixui, color: 'currentColor' },
    ],
  },
  {
    key: 'backend',
    Icon: Server,
    span: '',
    skills: [
      { name: 'Node.js', Icon: SiNodedotjs, color: '#5fa04e' },
      { name: 'Express', Icon: SiExpress, color: 'currentColor' },
      { name: 'Supabase', Icon: SiSupabase, color: '#3ecf8e' },
      { name: 'PostgreSQL', Icon: SiPostgresql, color: '#4169e1' },
      { name: 'SQL', Icon: SiMysql, color: '#4479a1' },
      { name: 'MongoDB', Icon: SiMongodb, color: '#47a248' },
      { name: 'JWT', Icon: SiJsonwebtokens, color: '#d63aff' },
      { name: 'Selenium', Icon: SiSelenium, color: '#43b02a' },
      { name: 'pandas', Icon: SiPandas, color: '#a78bfa' },
    ],
  },
  {
    key: 'mobile',
    Icon: Smartphone,
    span: '',
    skills: [
      { name: 'Ionic', Icon: SiIonic, color: '#3880ff' },
      { name: 'Capacitor', Icon: SiCapacitor, color: '#119eff' },
      { name: 'Android Studio', Icon: SiAndroidstudio, color: '#3ddc84' },
      { name: 'PWA', Icon: SiPwa, color: '#a855f7' },
    ],
  },
  {
    key: 'languages',
    Icon: Code2,
    span: '',
    skills: [
      { name: 'TypeScript', Icon: SiTypescript, color: '#3178c6' },
      { name: 'JavaScript', Icon: SiJavascript, color: '#f7df1e' },
      { name: 'Python', Icon: SiPython, color: '#3776ab' },
      { name: 'Java', Icon: FaJava, color: '#ea2d2e' },
      { name: 'C++', Icon: SiCplusplus, color: '#00599c' },
    ],
  },
  {
    key: 'tools',
    Icon: Wrench,
    span: '',
    skills: [
      { name: 'Git', Icon: SiGit, color: '#f05032' },
      { name: 'GitHub', Icon: SiGithub, color: 'currentColor' },
      { name: 'Docker', Icon: SiDocker, color: '#2496ed' },
      { name: 'VS Code', Icon: VscVscode, color: '#007acc' },
      { name: 'Figma', Icon: SiFigma, color: '#f24e1e' },
      { name: 'Vercel', Icon: SiVercel, color: 'currentColor' },
      { name: 'pnpm', Icon: SiPnpm, color: '#f69220' },
    ],
  },
];

const ALL = GROUPS.flatMap((g) => g.skills);

function SpotlightCard({ className = '', children }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <div
      onPointerMove={onMove}
      className={`glass group relative h-full overflow-hidden rounded-3xl p-6 transition-colors duration-300 hover:border-fuchsia-400/40 ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: 'radial-gradient(350px circle at var(--mx) var(--my), rgba(217,70,239,0.14), transparent 60%)' }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}

function Marquee({ reverse = false }) {
  const items = [...ALL, ...ALL];
  return (
    <div className="marquee-mask group flex overflow-hidden">
      <div
        className="flex w-max animate-marquee gap-3 pr-3 group-hover:[animation-play-state:paused]"
        style={{ animationDirection: reverse ? 'reverse' : 'normal' }}
        aria-hidden="true"
      >
        {items.map(({ name, Icon, color }, i) => (
          <span
            key={`${name}-${i}`}
            className="glass flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            <Icon style={{ color }} className="h-4 w-4" />
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  const { t } = useSettings();
  const s = t.skills;

  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          index="02"
          eyebrow={s.eyebrow}
          title={s.title}
          highlight={s.titleHighlight}
          subtitle={s.subtitle}
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {GROUPS.map((g, gi) => (
            <Reveal key={g.key} delay={gi * 90} className={g.span}>
              <SpotlightCard>
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-purple-600 to-pink-500 text-white shadow-lg shadow-fuchsia-500/20">
                      <g.Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-lg font-bold text-gray-900 dark:text-white">{s.groups[g.key]}</h3>
                  </div>
                  <span className="font-mono text-xs text-gray-400">{String(g.skills.length).padStart(2, '0')}</span>
                </div>

                <ul className="flex flex-wrap gap-2">
                  {g.skills.map(({ name, Icon, color }) => (
                    <li key={name}>
                      <span
                        className="group/skill flex items-center gap-2 rounded-xl border border-gray-200/80 bg-white/70 px-3 py-2 text-sm font-medium text-gray-800 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-white/[0.04] dark:text-gray-200"
                      >
                        <Icon
                          className="h-5 w-5 text-gray-900 transition-transform duration-300 group-hover/skill:scale-125 group-hover/skill:rotate-[-8deg] dark:text-white"
                          style={{ color }}
                        />
                        {name}
                      </span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200} className="mt-10 space-y-3">
          <Marquee />
          <Marquee reverse />
        </Reveal>
      </div>
    </section>
  );
}
