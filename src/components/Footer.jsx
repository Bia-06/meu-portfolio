import React, { useEffect, useState } from 'react';
import { ArrowUp, Github, Linkedin, Instagram, Coffee } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';

function BackToTop({ label }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? window.scrollY / max : 0);
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const visible = progress > 0.08;
  const r = 20;
  const circ = 2 * Math.PI * r;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label={label}
      className={`group fixed bottom-5 right-5 z-40 grid h-12 w-12 place-items-center rounded-full bg-white/80 shadow-xl shadow-fuchsia-500/20 backdrop-blur-xl transition-all duration-500 dark:bg-ink-800/80 sm:bottom-6 sm:right-6 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      }`}
    >
      <svg className="absolute inset-0 -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
        <defs>
          <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
        </defs>
        <circle cx="24" cy="24" r={r} fill="none" stroke="currentColor" strokeWidth="2.5" className="text-purple-200/60 dark:text-white/10" />
        <circle
          cx="24"
          cy="24"
          r={r}
          fill="none"
          stroke="url(#ring)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={circ * (1 - progress)}
        />
      </svg>
      <ArrowUp className="relative h-5 w-5 text-purple-600 transition-transform duration-300 group-hover:-translate-y-0.5 dark:text-purple-300" />
    </button>
  );
}

export default function Footer() {
  const { t } = useSettings();
  const year = new Date().getFullYear();

  const socials = [
    { href: 'https://github.com/Bia-06', Icon: Github, label: 'GitHub' },
    { href: 'https://www.linkedin.com/in/beatriz-pires-ab9564337/', Icon: Linkedin, label: 'LinkedIn' },
    { href: 'https://www.instagram.com/biaapires.bp/', Icon: Instagram, label: 'Instagram' },
  ];

  return (
    <footer className="relative mt-10 overflow-hidden border-t border-purple-200/60 dark:border-white/10">
      <div className="container-x py-12">
        {/* Assinatura gigante */}
        <p
          className="select-none text-center font-display text-[18vw] font-bold leading-none tracking-tighter text-transparent opacity-60 sm:text-[12vw] lg:text-[9rem]"
          style={{ WebkitTextStroke: '1.5px rgba(168, 85, 247, 0.45)' }}
          aria-hidden="true"
        >
          beatriz<span className="text-gradient" style={{ WebkitTextStroke: 0 }}>.</span>
        </p>

        <div className="mt-8 flex flex-col items-center justify-between gap-6 sm:flex-row">
          <p className="text-center text-sm text-gray-600 sm:text-left dark:text-gray-400">
            © {year} · {t.footer.before}{' '}
            <Coffee className="inline h-4 w-4 -translate-y-px text-fuchsia-500" aria-label="café" />{' '}
            {t.footer.after}
          </p>
          <div className="flex gap-2">
            {socials.map(({ href, Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="glass grid h-10 w-10 place-items-center rounded-full text-gray-600 transition-all duration-300 hover:-translate-y-1 hover:text-fuchsia-500 dark:text-gray-300"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <BackToTop label={t.footer.back} />
    </footer>
  );
}
