import React, { useEffect, useState } from 'react';
import { Check, Pizza, Sandwich } from 'lucide-react';
import { useInView } from '../../hooks/useInView';

/*
 * Terminal animado que ilustra o fluxo do CPLP:
 * Selenium abre o cardápio -> BeautifulSoup extrai -> pandas trata -> CSV + PDF.
 * Os nomes dos restaurantes são os que estão no código do projeto.
 */

const RESTAURANTS = [
  'ruffus-burger-house',
  'pizzaria-saldoce',
  'burguer-do-casquinha',
  'fukus-burguer',
  'heaven-burguer',
  'chale-lanches',
  'agitus-lanches',
];

const buildLines = (pt) => [
  { kind: 'cmd', text: 'python CôdigoFinal.py' },
  { kind: 'info', text: pt ? '› iniciando Chrome em modo headless (Selenium)' : '› starting headless Chrome (Selenium)' },
  ...RESTAURANTS.map((r) => ({ kind: 'ok', text: r, tail: pt ? 'cardápio coletado' : 'menu scraped' })),
  { kind: 'info', text: pt ? '› BeautifulSoup → pandas: formatando preços' : '› BeautifulSoup → pandas: formatting prices' },
  { kind: 'ok', text: pt ? 'dados salvos em CSV' : 'data saved to CSV' },
  { kind: 'ok', text: pt ? 'relatórios PDF gerados (ReportLab)' : 'PDF reports generated (ReportLab)' },
  { kind: 'done', text: pt ? 'pronto! compare os preços da concorrência' : 'done! compare competitor prices' },
];

export default function TerminalDemo({ language = 'pt' }) {
  const [ref, inView] = useInView({ once: false, threshold: 0.3 });
  const lines = buildLines(language === 'pt');
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const done = shown >= lines.length;
    const id = setTimeout(() => setShown((n) => (done ? 0 : n + 1)), done ? 3200 : shown === 0 ? 500 : 420);
    return () => clearTimeout(id);
  }, [inView, shown, lines.length]);

  return (
    <div
      ref={ref}
      className="overflow-hidden rounded-xl border border-white/10 bg-[#0f0b17] font-mono shadow-2xl"
      style={{ boxShadow: '0 30px 60px -20px rgba(239,68,68,0.35), 0 0 0 1px rgba(250,204,21,0.12)' }}
    >
      <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.03] px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 truncate text-[11px] text-gray-400">cplp — python</span>
        <span className="ml-auto flex gap-1.5 text-amber-300/80">
          <Pizza className="h-3.5 w-3.5" />
          <Sandwich className="h-3.5 w-3.5" />
        </span>
      </div>
      <div className="h-[400px] overflow-hidden p-4 text-[11px] leading-6 sm:h-[352px] sm:text-[12.5px]">
        {lines.slice(0, shown).map((line, i) => (
          <div key={i} className={`flex animate-fade-up gap-2 ${line.kind === 'ok' ? 'whitespace-nowrap' : 'whitespace-normal'}`}>
            {line.kind === 'cmd' && (
              <>
                <span className="text-pink-400">❯</span>
                <span className="text-gray-100">{line.text}</span>
              </>
            )}
            {line.kind === 'info' && <span className="text-sky-300">{line.text}</span>}
            {line.kind === 'ok' && (
              <>
                <Check className="h-4 w-4 flex-shrink-0 translate-y-1 text-emerald-400" strokeWidth={3} />
                <span className="truncate text-gray-200">{line.text}</span>
                {line.tail && (
                  <>
                    <span className="min-w-[1rem] flex-1 overflow-hidden text-gray-600">··················</span>
                    <span className="text-amber-300">{line.tail}</span>
                  </>
                )}
              </>
            )}
            {line.kind === 'done' && <span className="font-bold text-yellow-300">{line.text}</span>}
          </div>
        ))}
        {shown < lines.length && (
          <span className="inline-block h-4 w-2 translate-y-1 bg-gray-300 animate-blink" />
        )}
      </div>
    </div>
  );
}
