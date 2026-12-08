import React, { useEffect, useState } from 'react';
import { ArrowRight, MessageCircle, Sparkles, Atom } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import { useTilt } from '../hooks/useTilt';
import { projects } from '../data/projects';

/*
 * Digita "<Olá, eu sou a" na 1ª linha e "Beatriz />" na 2ª.
 * O texto completo fica reservado (invisível) por baixo, então o layout não
 * pula enquanto digita e o "/>" nunca quebra sozinho para outra linha.
 */
function Typewriter({ prefix, name, suffix }) {
  const line1 = prefix.trimEnd();
  const line2 = name + suffix;
  const total = line1.length + line2.length;
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count >= total) return;
    const id = setTimeout(() => setCount((c) => c + 1), count === 0 ? 400 : count === line1.length ? 260 : 70);
    return () => clearTimeout(id);
  }, [count, total, line1.length]);

  const typed1 = line1.slice(0, count);
  const typed2 = count > line1.length ? line2.slice(0, count - line1.length) : '';
  const typedName = typed2.slice(0, name.length);
  const typedSuffix = typed2.slice(name.length);
  const onLine2 = count > line1.length || count >= total;

  const cursor = <span className="ml-1 inline-block h-[0.8em] w-[3px] translate-y-[0.08em] rounded bg-fuchsia-500 animate-blink" />;
  const mono = 'font-mono font-medium text-purple-500/80 dark:text-purple-300/70';

  return (
    <span className="block" aria-label={`${line1} ${line2}`}>
      <span aria-hidden="true" className="block">
        <span className="block">
          <span className={`relative inline-block whitespace-nowrap text-[0.55em] leading-tight ${mono}`}>
            <span className="invisible">{line1}</span>
            <span className="absolute left-0 top-0">
              {typed1}
              {!onLine2 && cursor}
            </span>
          </span>
        </span>
        <span className="block">
        <span className="relative inline-block whitespace-nowrap">
          <span className="invisible">
            {name}
            <span className={`text-[0.55em] ${mono}`}>{suffix}</span>
          </span>
          <span className="absolute left-0 top-0 whitespace-nowrap">
            <span className="text-gradient-animated">{typedName}</span>
            <span className={`text-[0.55em] ${mono}`}>{typedSuffix}</span>
            {onLine2 && cursor}
          </span>
        </span>
        </span>
      </span>
    </span>
  );
}

function RoleRotator({ roles }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % roles.length), 2200);
    return () => clearInterval(id);
  }, [roles.length]);

  return (
    <span className="relative inline-flex h-[1.25em] flex-col overflow-hidden align-bottom">
      <span
        className="flex flex-col transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ transform: `translateY(-${i * 1.25}em)` }}
      >
        {roles.map((r) => (
          <span key={r} className="h-[1.25em] whitespace-nowrap text-gradient">
            {r}
          </span>
        ))}
      </span>
    </span>
  );
}

function CodeCard({ language }) {
  const tilt = useTilt(10);
  const pt = language === 'pt';

  const line = (n, children) => (
    <div className="flex gap-4">
      <span className="w-4 select-none text-right text-gray-500/60">{n}</span>
      <span>{children}</span>
    </div>
  );

  const k = (s) => <span className="text-pink-400">{s}</span>;
  const s = (v) => <span className="text-emerald-300">'{v}'</span>;
  const p = (v) => <span className="text-sky-300">{v}</span>;

  return (
    <div className="relative [perspective:1200px]">
      <div
        {...tilt}
        className="relative rounded-2xl transition-transform duration-300 ease-out [transform-style:preserve-3d]"
        style={{ transform: 'rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))' }}
      >
        <div className="conic-border rounded-2xl">
          <div className="overflow-hidden rounded-2xl bg-[#120b22]/95 shadow-2xl shadow-fuchsia-900/30 backdrop-blur-xl">
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              <span className="ml-3 font-mono text-xs text-gray-400">beatriz.js</span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-7 text-gray-200">
              {line(1, <>{k('const')} {p('beatriz')} = {'{'}</>)}
              {line(2, <>&nbsp;&nbsp;role: {s('Full Stack Developer')},</>)}
              {line(3, <>&nbsp;&nbsp;location: {s('Marília, SP')},</>)}
              {line(4, <>&nbsp;&nbsp;stack: [{s('React')}, {s('TypeScript')}, {s('Node')}],</>)}
              {line(5, <>&nbsp;&nbsp;loves: [{s(pt ? 'código limpo' : 'clean code')}, {s(pt ? 'café' : 'coffee')}],</>)}
              {line(6, <>&nbsp;&nbsp;{p('openToWork')}: <span className="text-amber-300">true</span>,</>)}
              {line(7, <>{'}'};</>)}
            </pre>
          </div>
        </div>

        {/* Brilho que segue o mouse */}
        <div
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 [@media(hover:hover)]:group-hover:opacity-100"
          style={{ background: 'radial-gradient(400px circle at var(--mx) var(--my), rgba(236,72,153,0.15), transparent 40%)' }}
        />

        {/* Chips flutuantes */}
        <div
          className="glass absolute -left-8 -top-6 flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-gray-800 shadow-xl animate-float dark:text-white"
          style={{ transform: 'translateZ(40px)' }}
        >
          <Atom className="h-4 w-4 text-sky-400" /> React
        </div>
        <div
          className="glass absolute -bottom-6 -right-6 flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-gray-800 shadow-xl animate-float dark:text-white"
          style={{ animationDelay: '-3s', transform: 'translateZ(60px)' }}
        >
          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px] shadow-emerald-400" />
          {pt ? 'Em produção' : 'In production'}
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const { t, language } = useSettings();
  const [mounted, setMounted] = useState(false);
  const h = t.hero;

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const stats = h.stats.map((s, i) => (i === 0 ? { ...s, value: String(projects.length) } : s));
  const enter = (delay) => ({
    className: `transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
      mounted ? 'translate-y-0 opacity-100 blur-0' : 'translate-y-6 opacity-0 blur-sm'
    }`,
    style: { transitionDelay: `${delay}ms` },
  });

  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden pb-20 pt-28 sm:pt-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
        <div className="text-center lg:text-left">
          <h1
            {...enter(120)}
            className={`${enter(120).className} font-display text-5xl font-bold leading-[1.05] tracking-tight text-gray-900 sm:text-6xl lg:text-7xl dark:text-white`}
          >
            <Typewriter key={language} prefix={h.greeting} name={h.name} suffix={h.close} />
          </h1>

          <p
            {...enter(240)}
            className={`${enter(240).className} mt-5 font-display text-2xl font-semibold text-gray-800 sm:text-3xl dark:text-gray-200`}
          >
            {language === 'pt' ? (
              <>
                {h.rolePrefix} <RoleRotator roles={h.roles} />
              </>
            ) : (
              <>
                <RoleRotator roles={h.roles} /> {h.roleSuffix}
              </>
            )}
          </p>

          <p
            {...enter(360)}
            className={`${enter(360).className} mx-auto mt-6 max-w-xl text-base leading-relaxed text-gray-600 sm:text-lg lg:mx-0 dark:text-gray-400`}
          >
            {h.description}
          </p>

          <div {...enter(480)} className={`${enter(480).className} mt-9 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start`}>
            <a href="#projects" className="btn-primary group">
              <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-white/25 opacity-0 group-hover:animate-shine group-hover:opacity-100" />
              <Sparkles className="h-4 w-4" />
              {h.ctaProjects}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#contact" className="btn-ghost group">
              <MessageCircle className="h-4 w-4" />
              {h.ctaContact}
            </a>
          </div>

          <dl
            {...enter(600)}
            className={`${enter(600).className} mx-auto mt-12 grid max-w-md grid-cols-3 gap-3 lg:mx-0`}
          >
            {stats.map((s) => (
              <div key={s.label} className="glass rounded-2xl px-3 py-4 text-center lg:text-left">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-2xl font-bold text-gradient sm:text-3xl">{s.value}</dd>
                <dd className="mt-1 text-xs leading-tight text-gray-600 dark:text-gray-400">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div {...enter(400)} className={`${enter(400).className} group hidden px-8 md:block lg:px-0`}>
          <div className="mx-auto max-w-md">
            <CodeCard language={language} />
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs font-medium text-gray-500 transition-colors hover:text-fuchsia-500 sm:flex dark:text-gray-400"
      >
        <span className="flex h-9 w-5 justify-center rounded-full border-2 border-current pt-1.5">
          <span className="h-2 w-1 rounded-full bg-current animate-bounce" />
        </span>
        {h.scroll}
      </a>
    </section>
  );
}
