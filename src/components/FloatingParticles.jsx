import React from 'react';

export default function FloatingParticles({ count = 10, active = true, color = 'bg-purple-300' }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(count)].map((_, i) => {
        const delay = Math.random() * 3;
        const duration = 10 + Math.random() * 10;

        return (
          <div
            key={i}
            className={`absolute w-1.5 h-1.5 ${color} rounded-full ${
              active ? 'animate-particle-in' : 'opacity-0'
            }`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${delay}s, ${delay * 0.3}s`,
              animationDuration: `${duration}s, 1.2s`,
            }}
          />
        );
      })}
    </div>
  );
}
