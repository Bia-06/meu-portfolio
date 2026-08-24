import React from 'react';
import { useSettings } from '../App';
import { useInView } from '../hooks/useInView';
import ParticleNetwork from './ParticleNetwork';

export default function Footer() {
  const { t } = useSettings();
  const [ref, isInView] = useInView();

  return (
    <footer ref={ref} className="relative py-10 bg-gradient-to-br from-white via-purple-50 to-pink-50 dark:from-gray-900 dark:via-purple-900/10 dark:to-pink-900/10 overflow-hidden">
      <ParticleNetwork active={isInView} maxParticles={20} density={12000} />

      <div
        className={`container mx-auto px-6 text-center relative z-10 transition-all duration-1000 ${
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <p className="text-gray-600 dark:text-gray-400">
          {t.footer}
        </p>
      </div>
    </footer>
  );
}