import React from 'react';
import BrowserFrame from './BrowserFrame';
import PetZoneDemo from './PetZoneDemo';
import TerminalDemo from './TerminalDemo';

/** Painel colorido (cor do projeto) com o mockup certo para cada tipo de mídia. */
export default function ProjectMedia({ project, language, compact = false, interactive = false }) {
  const { media, accent, title } = project;

  return (
    <div
      className={`group/media relative isolate overflow-hidden rounded-3xl border border-black/5 dark:border-white/10 ${
        compact ? 'p-4 sm:p-6' : 'p-5 sm:p-8 lg:p-10'
      }`}
      style={{
        background: `radial-gradient(120% 120% at 0% 0%, ${accent}38 0%, transparent 55%), radial-gradient(120% 120% at 100% 100%, ${accent}26 0%, transparent 50%)`,
      }}
    >
      {/* Padrão de pontos */}
      <div
        className="absolute inset-0 -z-10 opacity-40 dark:opacity-25"
        style={{
          backgroundImage: `radial-gradient(${accent}66 1px, transparent 1px)`,
          backgroundSize: '18px 18px',
          maskImage: 'radial-gradient(ellipse at center, black 20%, transparent 75%)',
        }}
      />
      {/* Orbe */}
      <div
        className="absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full transition-transform duration-700 group-hover/media:scale-125"
        style={{ background: `radial-gradient(closest-side, ${accent}55, transparent)` }}
      />

      {media.kind === 'browser' && (
        <BrowserFrame images={media.images} url={media.url} alt={title} accent={accent} interactive={interactive} />
      )}
      {media.kind === 'phone' && (
        <div className="py-2">
          <PetZoneDemo language={language} small={compact} />
        </div>
      )}
      {media.kind === 'terminal' && <TerminalDemo language={language} />}
    </div>
  );
}
