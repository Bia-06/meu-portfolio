import React from 'react';
import Reveal from './fx/Reveal';

export default function SectionHeading({ index, eyebrow, title, highlight, subtitle, align = 'center' }) {
  const alignCls = align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start';

  return (
    <div className={`mb-12 flex max-w-3xl flex-col gap-4 sm:mb-16 ${alignCls}`}>
      <Reveal>
        <span className="eyebrow">
          <span className="text-fuchsia-500">{index}</span>
          <span className="h-px w-4 bg-current opacity-40" />
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={80}>
        <h2 className="font-display text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl dark:text-white">
          {title} <span className="text-gradient">{highlight}</span>
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={160}>
          <p className="max-w-2xl text-base text-gray-600 sm:text-lg dark:text-gray-400">{subtitle}</p>
        </Reveal>
      )}
    </div>
  );
}
