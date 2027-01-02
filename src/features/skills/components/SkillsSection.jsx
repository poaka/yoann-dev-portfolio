import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, m } from 'framer-motion';
import {
  Smartphone,
  Code2,
  Server,
  Wrench,
  Zap,
  Atom,
  FileCode2,
  Palette,
  Layers,
  Terminal,
  Database,
  Cloud,
  GitBranch,
  Github,
  Figma,
  Send,
  BookOpen,
} from 'lucide-react';
import { SectionHeading } from '../../../shared/components/ui/SectionHeading';
import { MotionReveal } from '../../../shared/components/ui/MotionReveal';

const SKILL_TABS = [
  {
    id: 'mobile',
    num: '01',
    label: { fr: 'Mobile', en: 'Mobile' },
    summary: {
      fr: 'Applications multiplateformes Android & iOS rapides, pensées pour les réseaux locaux et le hors-ligne.',
      en: 'Fast cross-platform Android & iOS apps built with offline resilience and smooth UX.',
    },
    items: [
      { name: 'Flutter 3', note: { fr: 'UI native Android & iOS', en: 'Native iOS & Android UI' }, icon: Smartphone },
      { name: 'Dart', note: { fr: 'Architecture Feature-First', en: 'Feature-First architecture' }, icon: Zap },
      { name: 'Riverpod / BLoC', note: { fr: 'Gestion d’état prédictible', en: 'Predictable state management' }, icon: Layers },
      { name: 'Multi-SIM & QR', note: { fr: 'Plugins natifs & caméra', en: 'Native plugins & camera' }, icon: Code2 },
      { name: 'Offline Cache', note: { fr: 'Stockage local & sync', en: 'Local storage & sync' }, icon: Database },
      { name: 'REST & Supabase', note: { fr: 'Auth, temps réel & APIs', en: 'Auth, realtime & APIs' }, icon: Cloud },
    ],
  },
  {
    id: 'frontend',
    num: '02',
    label: { fr: 'Frontend', en: 'Frontend' },
    summary: {
      fr: 'Interfaces web modernes, accessibles, rapides et responsive avec un soin particulier pour le détail visuel.',
      en: 'Modern, accessible, responsive web interfaces crafted with strong attention to detail.',
    },
    items: [
      { name: 'React 19', note: { fr: 'Composants, Hooks & Router', en: 'Components, Hooks & Router' }, icon: Atom },
      { name: 'JavaScript ES6+', note: { fr: 'Async/await & Web APIs', en: 'Async/await & Web APIs' }, icon: FileCode2 },
      { name: 'Tailwind CSS', note: { fr: 'Design tokens & responsive', en: 'Design tokens & responsive' }, icon: Palette },
      { name: 'Framer Motion', note: { fr: 'Micro-interactions fluides', en: 'Fluid micro-interactions' }, icon: Zap },
      { name: 'Vite', note: { fr: 'Build rapide & optimisation', en: 'Fast build & bundling' }, icon: Layers },
      { name: 'HTML5 / SEO', note: { fr: 'Sémantique & Schema.org', en: 'Semantics & Schema.org' }, icon: Code2 },
    ],
  },
  {
    id: 'backend',
    num: '03',
    label: { fr: 'Backend', en: 'Backend' },
    summary: {
      fr: 'APIs REST propres, modélisation relationnelle solide et sécurité par rôles et politiques RLS.',
      en: 'Clean REST APIs, solid relational schemas, and role-based / RLS data security.',
    },
    items: [
      { name: 'Node.js', note: { fr: 'Services web asynchrones', en: 'Async web services' }, icon: Server },
      { name: 'Express.js', note: { fr: 'APIs REST & middlewares', en: 'REST APIs & middlewares' }, icon: Layers },
      { name: 'PostgreSQL', note: { fr: 'Modélisation & RLS', en: 'Modeling & RLS security' }, icon: Database },
      { name: 'Supabase', note: { fr: 'Auth, Postgres & Storage', en: 'Auth, Postgres & Storage' }, icon: Cloud },
      { name: 'MySQL & SQLite', note: { fr: 'Bases relationnelles légères', en: 'Relational & local DBs' }, icon: Database },
      { name: 'PHP / Python', note: { fr: 'APIs & scripts d’automatisation', en: 'APIs & automation scripts' }, icon: Terminal },
    ],
  },
  {
    id: 'tools',
    num: '04',
    label: { fr: 'Outils', en: 'Tools' },
    summary: {
      fr: 'Workflow structuré du prototypage Figma jusqu’aux tests QA et au déploiement continu.',
      en: 'Structured workflow from Figma prototyping through QA testing and continuous deployment.',
    },
    items: [
      { name: 'Git & GitHub', note: { fr: 'Branches, PR & Actions CI', en: 'Branching, PRs & Actions CI' }, icon: GitBranch },
      { name: 'GitLab', note: { fr: 'Dépôts & pipelines CI', en: 'Repos & CI pipelines' }, icon: Github },
      { name: 'Figma', note: { fr: 'Maquettes & systèmes UI', en: 'Wireframes & UI systems' }, icon: Figma },
      { name: 'Postman', note: { fr: 'Tests & doc d’APIs REST', en: 'REST API testing & docs' }, icon: Send },
      { name: 'QA Testing', note: { fr: 'Recette fonctionnelle', en: 'Functional QA validation' }, icon: Wrench },
      { name: 'Vercel & Notion', note: { fr: 'Déploiement & suivi projet', en: 'Deployments & docs' }, icon: BookOpen },
    ],
  },
];

export const SkillsSection = () => {
  const { i18n } = useTranslation();
  const currentLang = i18n.language?.startsWith('en') ? 'en' : 'fr';
  const [activeId, setActiveId] = useState('mobile');

  const activeTab = SKILL_TABS.find((tab) => tab.id === activeId) || SKILL_TABS[0];

  return (
    <section
      id="skills"
      className="py-24 md:py-32 bg-white/70 dark:bg-[#08101E]/60 border-y border-slate-200/80 dark:border-[#1A2B4C]/80 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <SectionHeading
            tag={currentLang === 'fr' ? 'Stack & savoir-faire' : 'Skills & stack'}
            title={currentLang === 'fr' ? 'Compétences.' : 'Capabilities.'}
            subtitle={
              currentLang === 'fr'
                ? 'Les technologies que j’utilise au quotidien pour concevoir des produits complets, sans barres de pourcentage artificielles.'
                : 'The stack I work with daily to ship end-to-end products — no arbitrary skill percentages.'
            }
          />
        </MotionReveal>

        {/* Numbered Tabs */}
        <div
          role="tablist"
          aria-label={currentLang === 'fr' ? 'Catégories de compétences' : 'Skill categories'}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10"
        >
          {SKILL_TABS.map((tab) => {
            const isActive = tab.id === activeId;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveId(tab.id)}
                className={`relative flex items-baseline gap-3 px-5 py-4 rounded-2xl border text-left transition-colors cursor-pointer ${
                  isActive
                    ? 'border-blue-700/40 dark:border-cyan-400/50 text-slate-900 dark:text-white'
                    : 'border-slate-200 dark:border-[#1A2B4C] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-600 bg-transparent'
                }`}
              >
                {isActive && (
                  <m.div
                    layoutId="activeSkillTab"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-2xl bg-blue-50/80 dark:bg-[#111D35] -z-10"
                  />
                )}
                <span
                  className={`text-xs font-mono font-bold ${
                    isActive
                      ? 'text-blue-700 dark:text-cyan-400'
                      : 'text-slate-400 dark:text-slate-500'
                  }`}
                >
                  {tab.num}
                </span>
                <span className="font-display text-sm sm:text-base font-bold tracking-tight">
                  {tab.label[currentLang]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Panel */}
        <AnimatePresence mode="wait">
          <m.div
            key={activeTab.id}
            role="tabpanel"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-3xl bg-white dark:bg-[#0B1324] border border-slate-200 dark:border-[#1A2B4C] p-6 sm:p-8 lg:p-10"
          >
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mb-8 leading-relaxed">
              {activeTab.summary[currentLang]}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {activeTab.items.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <m.div
                    key={item.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.3,
                      delay: idx * 0.045,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-50 dark:bg-[#050A14]/70 border border-slate-200/80 dark:border-[#1A2B4C]/80 hover:-translate-y-0.5 hover:border-blue-600/40 dark:hover:border-cyan-400/50 transition-all"
                  >
                    <div className="w-10 h-10 rounded-xl bg-blue-100/80 dark:bg-cyan-400/10 text-blue-700 dark:text-cyan-400 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                        {item.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                        {item.note[currentLang]}
                      </p>
                    </div>
                  </m.div>
                );
              })}
            </div>
          </m.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
