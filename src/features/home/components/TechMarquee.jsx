import React from 'react';
import {
  Smartphone,
  Atom,
  Server,
  Database,
  Layers,
  Code2,
  GitBranch,
  Figma,
  Zap,
  Globe,
} from 'lucide-react';

const TECH_ITEMS = [
  { name: 'Flutter', icon: Smartphone },
  { name: 'Dart', icon: Zap },
  { name: 'React 19', icon: Atom },
  { name: 'Tailwind CSS', icon: Layers },
  { name: 'Node.js', icon: Server },
  { name: 'Express.js', icon: Globe },
  { name: 'PostgreSQL', icon: Database },
  { name: 'Supabase', icon: Database },
  { name: 'JavaScript ES6+', icon: Code2 },
  { name: 'Git & GitHub', icon: GitBranch },
  { name: 'Figma', icon: Figma },
];

export const TechMarquee = () => {
  const repeated = [...TECH_ITEMS, ...TECH_ITEMS];

  return (
    <section
      aria-label="Technologies"
      className="py-6 border-y border-slate-200/80 dark:border-[#1A2B4C]/80 bg-white/60 dark:bg-[#08101E]/70 overflow-hidden"
    >
      <div className="marquee-wrapper marquee-mask max-w-full overflow-hidden">
        <div className="animate-marquee flex items-center gap-3 sm:gap-4 pr-4">
          {repeated.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={`${item.name}-${idx}`}
                className="flex items-center gap-2.5 px-4 py-2 rounded-full border border-slate-200 dark:border-[#1A2B4C] bg-white dark:bg-[#0B1324] text-xs sm:text-sm font-mono font-medium text-slate-700 dark:text-slate-300 shrink-0"
              >
                <Icon className="w-4 h-4 text-blue-700 dark:text-cyan-400 shrink-0" />
                <span>{item.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
