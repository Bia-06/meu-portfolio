import React from 'react';
import { Globe, Monitor } from 'lucide-react';
import { SiAndroid, SiApple, SiPwa } from 'react-icons/si';

const PLATFORMS = {
  web: { label: 'Web', Icon: Globe },
  pwa: { label: 'PWA', Icon: SiPwa },
  android: { label: 'Android', Icon: SiAndroid },
  ios: { label: 'iOS', Icon: SiApple },
  desktop: { label: 'Desktop', Icon: Monitor },
};

export function StatusBadge({ project, language }) {
  const on = project.statusTone === 'live';
  const dot = on ? 'bg-emerald-500' : 'bg-amber-400';

  return (
    <span className="chip gap-1.5 border-gray-200 bg-white/70 text-gray-700 dark:border-white/10 dark:bg-white/5 dark:text-gray-300">
      <span className="relative flex h-2 w-2">
        {on && <span className={`absolute inline-flex h-full w-full animate-ping rounded-full ${dot} opacity-60`} />}
        <span className={`relative inline-flex h-2 w-2 rounded-full ${dot}`} />
      </span>
      {project.status[language]}
    </span>
  );
}

/** Selos das plataformas em que o projeto roda (Web, PWA, Android, iOS...). */
export function PlatformBadges({ platforms = [], accent }) {
  if (!platforms.length) return null;

  return (
    <ul className="flex flex-wrap gap-1.5">
      {platforms.map((key) => {
        const { label, Icon } = PLATFORMS[key];
        return (
          <li
            key={key}
            className="inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 text-[11px] font-semibold text-gray-700 dark:text-gray-200"
            style={{ borderColor: `${accent}40`, background: `${accent}12` }}
          >
            <Icon className="h-3.5 w-3.5" style={{ color: accent }} />
            {label}
          </li>
        );
      })}
    </ul>
  );
}
