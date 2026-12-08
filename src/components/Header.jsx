import React, { useEffect, useRef, useState } from 'react';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';

const SECTIONS = ['home', 'about', 'skills', 'projects', 'contact'];

export default function Header() {
  const { theme, toggleTheme, language, toggleLanguage, t } = useSettings();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const progressRef = useRef(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [active, setActive] = useState('home');

  // Progresso de leitura + header compacto
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        // Atualiza a barra direto no DOM (sem re-renderizar o header a cada frame)
        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
        }
        setIsScrolled(y > 20);
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Seção ativa (scrollspy)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Trava a rolagem com o menu aberto e fecha com Esc
  useEffect(() => {
    if (!isMenuOpen) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && setIsMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      root.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [isMenuOpen]);

  const links = SECTIONS.map((id) => ({ id, text: t.nav[id] }));

  const iconBtn =
    'grid h-10 w-10 place-items-center rounded-full text-gray-700 transition-colors hover:bg-purple-100 hover:text-purple-700 dark:text-gray-300 dark:hover:bg-white/10 dark:hover:text-white';

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <nav
          className={`relative mx-auto flex max-w-6xl items-center justify-between gap-3 overflow-hidden rounded-2xl px-3 py-2 transition-all duration-500 sm:px-4 ${
            isScrolled || isMenuOpen
              ? 'glass shadow-lg shadow-purple-900/5 dark:shadow-black/30'
              : 'border border-transparent bg-transparent'
          }`}
        >
          {/* Progresso de leitura */}
          <span
            ref={progressRef}
            className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-gradient-to-r from-purple-500 via-fuchsia-500 to-pink-500"
            style={{ transform: 'scaleX(0)' }}
            aria-hidden="true"
          />

          <a href="#home" className="group px-2 py-1.5" aria-label="Beatriz Pires">
            <span className="font-display text-xl font-bold tracking-tight text-gray-900 transition-colors group-hover:text-purple-600 dark:text-white dark:group-hover:text-purple-300">
              Beatriz<span className="text-fuchsia-500">.</span>
            </span>
          </a>

          {/* Links (desktop) */}
          <ul className="hidden items-center gap-1 md:flex">
            {links.map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative isolate rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-purple-700 dark:text-white'
                        : 'text-gray-600 hover:text-purple-700 dark:text-gray-400 dark:hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <span className="absolute inset-0 -z-10 rounded-full bg-purple-100 animate-scale-in dark:bg-white/10" />
                    )}
                    {link.text}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-1">
            <button
              onClick={toggleLanguage}
              className={`${iconBtn} w-auto px-3 font-mono text-xs font-bold uppercase`}
              aria-label={t.nav.toggleLanguage}
              title={t.nav.toggleLanguage}
            >
              {language === 'pt' ? 'EN' : 'PT'}
            </button>
            <button onClick={toggleTheme} className={iconBtn} aria-label={t.nav.toggleTheme} title={t.nav.toggleTheme}>
              <span key={theme} className="animate-scale-in">
                {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </span>
            </button>
            <button
              onClick={() => setIsMenuOpen((o) => !o)}
              className={`${iconBtn} md:hidden`}
              aria-label={t.nav.menu}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Menu mobile em tela cheia */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 md:hidden ${isMenuOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
        aria-hidden={!isMenuOpen}
      >
        <div
          className={`absolute inset-0 bg-[#faf7ff]/90 backdrop-blur-2xl transition-opacity duration-500 dark:bg-ink-900/90 ${
            isMenuOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setIsMenuOpen(false)}
        />
        <ul className="relative flex h-full flex-col justify-center gap-2 px-8">
          {links.map((link, i) => (
            <li
              key={link.id}
              className={`transition-all duration-500 ${
                isMenuOpen ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'
              }`}
              style={{ transitionDelay: isMenuOpen ? `${80 + i * 60}ms` : '0ms' }}
            >
              <a
                href={`#${link.id}`}
                tabIndex={isMenuOpen ? 0 : -1}
                onClick={() => setIsMenuOpen(false)}
                className="group flex items-baseline gap-4 py-2"
              >
                <span className="font-mono text-sm text-fuchsia-500">0{i + 1}</span>
                <span
                  className={`font-display text-4xl font-bold tracking-tight transition-colors ${
                    active === link.id ? 'text-gradient' : 'text-gray-900 group-hover:text-purple-600 dark:text-white'
                  }`}
                >
                  {link.text}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
