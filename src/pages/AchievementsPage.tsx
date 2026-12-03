import { useState } from 'react';
import { Award } from 'lucide-react';
import {
  ACHIEVEMENT_CATEGORIES,
  ACHIEVEMENTS,
  AchievementCategory,
} from '../data/profileData';
import { PageHeader } from '../components/PageHeader';
import { Reveal, StaggerContainer, StaggerItem } from '../components/MotionPrimitives';

export function AchievementsPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | AchievementCategory>('All');

  const filtered =
    selectedCategory === 'All'
      ? ACHIEVEMENTS
      : ACHIEVEMENTS.filter((item) => item.category === selectedCategory);

  return (
    <div>
      <PageHeader
        kicker="Honors, Fellowships & Citations"
        title="Awards & Achievements"
        subtitle="Illustrative recognitions across academic excellence, engineering research, institutional leadership, and professional society fellowships."
      />

      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <Reveal className="flex flex-wrap items-center gap-2 mb-10 pb-6 border-b border-slate-200">
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className={`px-3.5 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                selectedCategory === 'All'
                  ? 'bg-[#1746A2] text-white'
                  : 'bg-slate-100 text-[#202B3C] hover:bg-[#F3F7FD] hover:text-[#1746A2]'
              }`}
            >
              All Recognitions
            </button>
            {ACHIEVEMENT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#1746A2] text-white'
                      : 'bg-slate-100 text-[#202B3C] hover:bg-[#F3F7FD] hover:text-[#1746A2]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => (
              <StaggerItem
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-7 hover:border-[#1746A2]/45 hover:shadow-[0_10px_28px_-14px_rgba(23,70,162,0.2)] transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-[#F3F7FD] border border-[#1746A2]/15 flex items-center justify-center text-[#1746A2]">
                      <Award className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#1746A2] tabular-nums">
                      {item.year}
                    </span>
                  </div>

                  <p className="text-xs font-medium text-[#718096] mb-1.5">
                    {item.category}
                  </p>
                  <h2 className="font-serif text-lg sm:text-xl font-semibold text-[#102A56] leading-snug">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-sm text-[#4A5568] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 text-xs text-[#718096]">
                  <p className="font-semibold text-[#202B3C]">{item.conferringBody}</p>
                  <p className="mt-0.5">{item.location}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </div>
  );
}
