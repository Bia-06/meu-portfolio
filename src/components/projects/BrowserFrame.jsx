import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Lock } from 'lucide-react';

/**
 * Moldura de navegador para os prints dos projetos.
 * Com `interactive` e mais de uma imagem, vira uma galeria com setas e miniaturas.
 */
export default function BrowserFrame({ images, url, alt, accent, interactive = false }) {
  const [index, setIndex] = useState(0);
  const gallery = interactive && images.length > 1;
  const go = (dir) => setIndex((i) => (i + dir + images.length) % images.length);

  return (
    <div>
      <div
        className="overflow-hidden rounded-xl border border-black/10 bg-white shadow-2xl dark:border-white/10 dark:bg-[#1a1328]"
        style={{ boxShadow: `0 30px 60px -20px ${accent}55, 0 0 0 1px ${accent}22` }}
      >
        <div className="flex items-center gap-3 border-b border-black/5 bg-gray-100/90 px-3 py-2 dark:border-white/5 dark:bg-white/[0.04]">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </div>
          <div className="flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-md bg-white px-3 py-1 font-mono text-[10px] text-gray-500 sm:text-[11px] dark:bg-black/30 dark:text-gray-400">
            <Lock className="h-3 w-3 flex-shrink-0" style={{ color: accent }} />
            <span className="truncate">{url}</span>
          </div>
          <span className="hidden w-10 sm:block" />
        </div>

        <div className={`group/gal relative overflow-hidden aspect-[16/10]`}>
          {(gallery ? images : images.slice(0, 1)).map((src, i) => (
            <img
              key={src}
              src={src}
              alt={`${alt} (${i + 1}/${images.length})`}
              loading="lazy"
              decoding="async"
              className={`absolute inset-0 h-full w-full object-cover object-left-top transition-all duration-700 ease-out group-hover/media:scale-[1.03] ${
                i === index ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}

          {gallery && (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Anterior / Previous"
                className="absolute left-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-black/55 text-white backdrop-blur transition hover:bg-black/75"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Próxima / Next"
                className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-black/55 text-white backdrop-blur transition hover:bg-black/75"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
              <span className="absolute bottom-2 right-2 rounded-full bg-black/60 px-2 py-0.5 font-mono text-[11px] text-white backdrop-blur">
                {index + 1}/{images.length}
              </span>
            </>
          )}
        </div>
      </div>

      {gallery && (
        <div className="mt-3 flex justify-center gap-2">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`${i + 1}/${images.length}`}
              aria-current={i === index}
              className={`relative aspect-[16/10] w-16 overflow-hidden rounded-md border-2 transition-all sm:w-20 ${
                i === index ? 'opacity-100' : 'border-transparent opacity-50 hover:opacity-90'
              }`}
              style={i === index ? { borderColor: accent } : undefined}
            >
              <img src={src} alt="" loading="lazy" className="h-full w-full object-cover object-left-top" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
