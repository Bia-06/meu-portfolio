import React, { useEffect, useState } from 'react';
import {
  Check, ChevronLeft, Home, CalendarDays, PawPrint, User, Truck, MapPin, Bath, Scissors, Stethoscope, Syringe, Dog, Cat,
} from 'lucide-react';
import { useInView } from '../../hooks/useInView';

/*
 * Demonstração ilustrativa do fluxo de agendamento em 5 passos do PetZone,
 * desenhada com as cores reais do app (o app roda só localmente).
 */

const C = {
  brand: '#ad8bc9',
  strong: '#7f5aa0',
  ink: '#432654',
  soft: '#f3eef7',
  text: '#1f1f1f',
  slate: '#717173',
  line: '#e7e2ec',
};

const SERVICES = [
  { pt: 'Banho', en: 'Bath', bg: '#e3f0fb', fg: '#1d5e9c', Icon: Bath, on: true },
  { pt: 'Tosa', en: 'Grooming', bg: '#fdeedd', fg: '#9a4a0b', Icon: Scissors, on: true },
  { pt: 'Consulta', en: 'Vet visit', bg: '#e3f4ea', fg: '#1f6b43', Icon: Stethoscope, on: false },
  { pt: 'Vacina', en: 'Vaccine', bg: '#fbe7ee', fg: '#a3264f', Icon: Syringe, on: false },
];

const L = {
  pt: {
    steps: ['Qual pet?', 'Serviços', 'Dia e horário', 'Busca e entrega', 'Confirmação'],
    next: 'Continuar',
    confirm: 'Confirmar agendamento',
    busy: 'ocupado',
    pickup: 'Buscar e entregar em casa',
    pickupHint: 'Endereço preenchido pelo CEP',
    done: 'Agendado!',
    summaryPet: 'Pet',
    summaryWhen: 'Quando',
    summaryServices: 'Serviços',
    when: 'Ter, 9 · 10:00',
    days: ['Seg', 'Ter', 'Qua', 'Qui'],
    breed1: 'Golden',
    breed2: 'Siamês',
  },
  en: {
    steps: ['Which pet?', 'Services', 'Date & time', 'Pickup & delivery', 'Confirmation'],
    next: 'Continue',
    confirm: 'Confirm booking',
    busy: 'taken',
    pickup: 'Pick up and deliver at home',
    pickupHint: 'Address filled from postal code',
    done: 'Booked!',
    summaryPet: 'Pet',
    summaryWhen: 'When',
    summaryServices: 'Services',
    when: 'Tue, 9 · 10:00',
    days: ['Mon', 'Tue', 'Wed', 'Thu'],
    breed1: 'Golden',
    breed2: 'Siamese',
  },
};

function StepPet({ l }) {
  const pets = [
    { name: 'Thor', breed: l.breed1, Icon: Dog, on: true },
    { name: 'Mia', breed: l.breed2, Icon: Cat, on: false },
  ];
  return (
    <div className="grid grid-cols-2 gap-2">
      {pets.map((p) => (
        <div
          key={p.name}
          className="relative rounded-2xl border-2 p-3 text-center"
          style={{ borderColor: p.on ? C.brand : C.line, background: p.on ? C.soft : '#fff' }}
        >
          {p.on && (
            <span className="absolute right-1.5 top-1.5 grid h-4 w-4 place-items-center rounded-full text-white" style={{ background: C.strong }}>
              <Check className="h-2.5 w-2.5" strokeWidth={3} />
            </span>
          )}
          <div className="mx-auto mb-1.5 grid h-11 w-11 place-items-center rounded-full bg-white shadow-sm" style={{ color: C.strong }}>
            <p.Icon className="h-6 w-6" strokeWidth={1.8} />
          </div>
          <p className="text-[12px] font-bold" style={{ color: C.text }}>{p.name}</p>
          <p className="text-[10px]" style={{ color: C.slate }}>{p.breed}</p>
        </div>
      ))}
    </div>
  );
}

function StepServices({ lang }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {SERVICES.map((s) => (
        <div
          key={s.pt}
          className="relative flex flex-col items-start gap-1 rounded-2xl p-3"
          style={{ background: s.bg, outline: s.on ? `2px solid ${s.fg}` : 'none', outlineOffset: -2 }}
        >
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-white/70" style={{ color: s.fg }}>
            <s.Icon className="h-4 w-4" />
          </span>
          <span className="text-[11px] font-bold" style={{ color: s.fg }}>{s[lang]}</span>
          {s.on && (
            <span className="absolute right-2 top-2 grid h-4 w-4 place-items-center rounded-full text-white" style={{ background: s.fg }}>
              <Check className="h-2.5 w-2.5" strokeWidth={3} />
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

function StepTime({ l }) {
  const slots = [
    { t: '09:00' },
    { t: '09:30', busy: true },
    { t: '10:00', on: true },
    { t: '10:30' },
    { t: '11:00', busy: true },
    { t: '11:30' },
  ];
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-4 gap-1.5">
        {l.days.map((d, i) => (
          <div
            key={d}
            className="rounded-xl py-1.5 text-center"
            style={{ background: i === 1 ? C.strong : C.soft, color: i === 1 ? '#fff' : C.ink }}
          >
            <p className="text-[9px] font-medium opacity-80">{d}</p>
            <p className="text-[13px] font-bold">{8 + i}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-1.5">
        {slots.map((s) => (
          <div
            key={s.t}
            className="rounded-lg border py-1.5 text-center text-[11px] font-semibold"
            style={{
              borderColor: s.on ? C.strong : C.line,
              background: s.on ? C.strong : s.busy ? '#f4f4f5' : '#fff',
              color: s.on ? '#fff' : s.busy ? '#a1a1aa' : C.text,
              textDecoration: s.busy ? 'line-through' : 'none',
            }}
            title={s.busy ? l.busy : undefined}
          >
            {s.t}
          </div>
        ))}
      </div>
    </div>
  );
}

function StepPickup({ l }) {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center gap-2.5 rounded-2xl p-3" style={{ background: C.soft }}>
        <span className="grid h-8 w-8 place-items-center rounded-full bg-white" style={{ color: C.strong }}>
          <Truck className="h-4 w-4" />
        </span>
        <p className="flex-1 text-[11px] font-semibold leading-tight" style={{ color: C.ink }}>{l.pickup}</p>
        <span className="relative h-5 w-9 rounded-full" style={{ background: C.strong }}>
          <span className="absolute right-0.5 top-0.5 h-4 w-4 rounded-full bg-white shadow" />
        </span>
      </div>
      <div className="rounded-2xl border p-3" style={{ borderColor: C.line }}>
        <div className="flex items-center gap-1.5 text-[10px] font-medium" style={{ color: C.slate }}>
          <MapPin className="h-3 w-3" /> {l.pickupHint}
        </div>
        <div className="mt-2 space-y-1.5">
          <div className="h-2.5 w-3/4 rounded-full" style={{ background: C.line }} />
          <div className="h-2.5 w-1/2 rounded-full" style={{ background: C.line }} />
        </div>
      </div>
    </div>
  );
}

function StepConfirm({ l, lang }) {
  return (
    <div className="space-y-2.5">
      <div className="flex flex-col items-center gap-1 py-1">
        <span className="grid h-11 w-11 place-items-center rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-500/30">
          <Check className="h-6 w-6" strokeWidth={3} />
        </span>
        <p className="text-[13px] font-bold" style={{ color: C.ink }}>{l.done}</p>
      </div>
      <div className="space-y-1.5 rounded-2xl p-3 text-[10.5px]" style={{ background: C.soft, color: C.ink }}>
        <div className="flex justify-between"><span className="opacity-70">{l.summaryPet}</span><b>Thor</b></div>
        <div className="flex justify-between"><span className="opacity-70">{l.summaryWhen}</span><b>{l.when}</b></div>
        <div className="flex justify-between gap-2">
          <span className="opacity-70">{l.summaryServices}</span>
          <b className="text-right">{SERVICES.filter((s) => s.on).map((s) => s[lang]).join(' + ')}</b>
        </div>
      </div>
    </div>
  );
}

export default function PetZoneDemo({ language = 'pt', small = false }) {
  const [ref, inView] = useInView({ once: false, threshold: 0.3 });
  const [step, setStep] = useState(0);
  const l = L[language];

  useEffect(() => {
    if (!inView) return;
    const id = setInterval(() => setStep((s) => (s + 1) % 5), 2600);
    return () => clearInterval(id);
  }, [inView]);

  const screens = [
    <StepPet key="0" l={l} />,
    <StepServices key="1" lang={language} />,
    <StepTime key="2" l={l} />,
    <StepPickup key="3" l={l} />,
    <StepConfirm key="4" l={l} lang={language} />,
  ];

  return (
    <div ref={ref} className={`relative mx-auto ${small ? 'w-[230px]' : 'w-[250px] sm:w-[260px]'}`}>
      {/* Corpo do celular */}
      <div className="relative rounded-[2.6rem] bg-[#1b1424] p-2.5 shadow-2xl shadow-[#ad8bc9]/40 ring-1 ring-white/10">
        <div className="absolute -left-[3px] top-24 h-10 w-[3px] rounded-l bg-[#2a2136]" />
        <div className="absolute -right-[3px] top-32 h-14 w-[3px] rounded-r bg-[#2a2136]" />

        <div className="relative flex aspect-[9/17.5] flex-col overflow-hidden rounded-[2.1rem] bg-white">
          {/* Status bar + ilha */}
          <div className="relative flex items-center justify-between px-5 pb-1 pt-2.5 text-[10px] font-semibold" style={{ color: C.text }}>
            <span>9:41</span>
            <span className="absolute left-1/2 top-2 h-5 w-20 -translate-x-1/2 rounded-full bg-black" />
            <span className="flex items-center gap-1">
              <span className="h-2 w-3 rounded-sm border border-current" />
            </span>
          </div>

          {/* Cabeçalho do app */}
          <div className="flex items-center gap-2 px-4 pb-2 pt-2">
            <ChevronLeft className="h-4 w-4" style={{ color: C.slate }} />
            <img src="/petzone-icon.png" alt="" className="h-6 w-6 rounded-md object-contain" />
            <span className="text-[13px] font-extrabold" style={{ color: C.brand }}>PetZone</span>
          </div>

          {/* Progresso dos 5 passos */}
          <div className="px-4">
            <div className="flex gap-1">
              {[0, 1, 2, 3, 4].map((i) => (
                <span
                  key={i}
                  className="h-1 flex-1 rounded-full transition-colors duration-500"
                  style={{ background: i <= step ? C.strong : C.line }}
                />
              ))}
            </div>
            <p className="mt-3 text-[10px] font-semibold uppercase tracking-wider" style={{ color: C.slate }}>
              {language === 'pt' ? 'Passo' : 'Step'} {step + 1}/5
            </p>
            <p key={`t${step}`} className="animate-fade-up text-[16px] font-extrabold" style={{ color: C.ink }}>
              {l.steps[step]}
            </p>
          </div>

          {/* Conteúdo do passo */}
          <div className="relative flex-1 px-4 pt-3">
            <div key={step} className="animate-fade-up">
              {screens[step]}
            </div>
          </div>

          {/* Botão */}
          <div className="px-4 pb-2">
            <div
              className="rounded-xl py-2.5 text-center text-[12px] font-bold text-white transition-colors duration-500"
              style={{ background: step === 4 ? '#10b981' : C.strong }}
            >
              {step === 3 ? l.confirm : step === 4 ? <Check className="mx-auto h-4 w-4" strokeWidth={3} /> : l.next}
            </div>
          </div>

          {/* Tab bar */}
          <div className="flex justify-around border-t px-4 pb-3 pt-2" style={{ borderColor: C.line, color: C.slate }}>
            <Home className="h-4 w-4" />
            <CalendarDays className="h-4 w-4" style={{ color: C.strong }} />
            <PawPrint className="h-4 w-4" />
            <User className="h-4 w-4" />
          </div>
        </div>
      </div>
    </div>
  );
}
