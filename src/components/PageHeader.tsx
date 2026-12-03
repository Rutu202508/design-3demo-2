import React from 'react';
import { Reveal, TextReveal } from './MotionPrimitives';

interface PageHeaderProps {
  kicker: string;
  title: string;
  subtitle: string;
  rightSlot?: React.ReactNode;
}

export function PageHeader({ kicker, title, subtitle, rightSlot }: PageHeaderProps) {
  return (
    <section className="relative bg-[#F3F7FD] dark:bg-[#101C33] border-b border-slate-200/80 dark:border-slate-800 overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-architectural-grid opacity-60 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-gradient-to-br from-[#55A8F5]/15 to-[#1746A2]/5 blur-3xl pointer-events-none"
      />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-14 lg:py-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-3xl">
            <Reveal yOffset={10}>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#1746A2] dark:text-[#55A8F5] mb-3">
                {kicker}
              </p>
            </Reveal>
            <TextReveal delay={0.05}>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#102A56] dark:text-white tracking-tight leading-[1.14]">
                {title}
              </h1>
            </TextReveal>
            <Reveal delay={0.14} yOffset={12}>
              <p className="mt-4 text-base sm:text-lg text-[#4A5568] dark:text-slate-300 leading-relaxed max-w-2xl">
                {subtitle}
              </p>
            </Reveal>
          </div>
          {rightSlot && (
            <Reveal delay={0.18} yOffset={10} className="shrink-0">
              {rightSlot}
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
