import React from 'react';
import { useTranslation } from 'react-i18next';
import {
  MapPin,
  TrendingUp,
  ShoppingBag,
  Briefcase,
  Sprout,
  CheckSquare,
  Search,
  CheckCircle2,
  Shield,
  Wrench,
  QrCode,
  PhoneCall,
} from 'lucide-react';

export const ProjectMockup = ({ project, size = 'card' }) => {
  const { i18n } = useTranslation();
  const currentLang = i18n.language?.startsWith('en') ? 'en' : 'fr';
  const heightClass = size === 'detail' ? 'h-72 sm:h-[420px]' : 'h-64';
  const imageBase = project.image?.replace(/\.webp$/, '') || '';
  const imageSizes = size === 'detail' ? '(max-width: 768px) 100vw, 768px' : '(max-width: 768px) 100vw, 400px';

  // 1. Real Captured Screenshots (FIXERPRO237 & DESSEEVENT)
  if (project.image) {
    return (
      <div
        className={`relative w-full ${heightClass} bg-gradient-to-br from-[#0D1527] to-[#060913] p-3 sm:p-4 flex flex-col justify-center overflow-hidden rounded-t-2xl`}
      >
        <div className="relative w-full h-full bg-slate-950 rounded-xl border border-slate-800 shadow-2xl flex flex-col overflow-hidden">
          {/* Browser Chrome Top Bar */}
          <div className="h-7 bg-slate-900 border-b border-slate-800 px-3 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-red-500/80" />
              <span className="w-2 h-2 rounded-full bg-amber-500/80" />
              <span className="w-2 h-2 rounded-full bg-emerald-500/80" />
            </div>
            <span className="text-[9px] sm:text-[10px] font-mono text-slate-400 truncate max-w-[180px] sm:max-w-xs">
              {project.displayUrl || project.title}
            </span>
            {project.demoUrl ? (
              <span className="text-[8px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 font-bold uppercase">
                LIVE
              </span>
            ) : (
              <span className="text-[8px] font-mono px-1.5 py-0.5 rounded bg-blue-500/15 text-blue-400 font-bold uppercase">
                {project.deviceType === 'mobile' ? 'APP' : 'CODE'}
              </span>
            )}
          </div>

          {/* Real Application Screenshot */}
          <div className="relative flex-1 overflow-hidden bg-slate-900">
            <picture>
              <source
                type="image/avif"
                srcSet={`${imageBase}-400.avif 400w, ${imageBase}-768.avif 768w`}
                sizes={imageSizes}
              />
              <source srcSet={project.image} type="image/webp" />
              <img
                src={project.imageFallback || project.image}
                width={1280}
                height={800}
                alt={currentLang === 'fr'
                  ? `Capture d\u00e9cran de ${project.title}, projet web ou mobile r\u00e9alis\u00e9 par Yoann`
                  : `Screenshot of ${project.title}, a web or mobile project by Yoann`}
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                loading={size === 'detail' ? 'eager' : 'lazy'}
                fetchPriority={size === 'detail' ? 'high' : undefined}
                decoding="async"
              />
            </picture>
            <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-slate-950/60 to-transparent pointer-events-none" />
          </div>
        </div>
      </div>
    );
  }

  // 2. Full-Stack Group Case: AgroLink (Mobile + API + Web Monorepo)
  if (project.id === 'agrolink') {
    return (
      <div
        className={`relative w-full ${heightClass} bg-gradient-to-br from-[#082018] to-[#050A14] p-4 flex flex-col justify-center overflow-hidden rounded-t-2xl`}
      >
        <div className="relative w-full h-full bg-slate-950 rounded-xl border border-emerald-900/60 shadow-2xl flex flex-col overflow-hidden">
          <div className="h-7 bg-slate-900 border-b border-slate-800 px-3 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-red-500/80" />
              <span className="w-2 h-2 rounded-full bg-amber-500/80" />
              <span className="w-2 h-2 rounded-full bg-emerald-500/80" />
            </div>
            <span className="text-[9px] font-mono text-slate-400">{project.displayUrl}</span>
            <Sprout className="w-3 h-3 text-emerald-400" />
          </div>

          <div className="p-3.5 flex-1 bg-gradient-to-b from-[#0C1D17] to-[#070B14] flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Sprout className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-xs font-bold font-sans text-white">AgroLink Monorepo</span>
              </div>
              <span className="text-[8px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 font-bold">
                CI / CD
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 my-2">
              <div className="p-2 rounded-lg bg-slate-900/90 border border-emerald-800/40 space-y-1">
                <span className="text-[8px] font-mono text-emerald-400 font-bold block">mobile/</span>
                <span className="text-[8px] text-slate-300 block">Flutter</span>
                <span className="text-[7px] text-slate-500 block">Riverpod</span>
              </div>
              <div className="p-2 rounded-lg bg-slate-900/90 border border-blue-800/40 space-y-1">
                <span className="text-[8px] font-mono text-blue-400 font-bold block">api/</span>
                <span className="text-[8px] text-slate-300 block">Express 5</span>
                <span className="text-[7px] text-slate-500 block">JWT • SQLite</span>
              </div>
              <div className="p-2 rounded-lg bg-slate-900/90 border border-cyan-800/40 space-y-1">
                <span className="text-[8px] font-mono text-cyan-400 font-bold block">web/</span>
                <span className="text-[8px] text-slate-300 block">React 19</span>
                <span className="text-[7px] text-slate-500 block">Vite • Axios</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[8px] text-slate-500 font-mono">
              <span>Supabase + REST API</span>
              <span className="text-emerald-400 font-bold">Team Repo</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 3. Mobile Case: AgroLink CM (MboaHarvest)
  if (project.id === 'agrolink-cm') {
    return (
      <div
        className={`relative w-full ${heightClass} bg-gradient-to-br from-[#081F1A] to-[#050A14] flex items-center justify-center p-4 overflow-hidden rounded-t-2xl`}
      >
        <div className="absolute inset-0 bg-emerald-600/10 blur-2xl pointer-events-none" />
        <div className="relative w-44 sm:w-48 h-56 sm:h-60 bg-slate-950 rounded-[30px] border-4 border-slate-700/80 shadow-2xl p-2.5 flex flex-col justify-between overflow-hidden">
          <div className="w-14 h-3 bg-slate-800 rounded-full mx-auto mb-2 shrink-0 flex items-center justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-slate-900" />
          </div>

          <div className="w-full flex-1 bg-[#071310] rounded-2xl p-2.5 flex flex-col justify-between overflow-hidden border border-emerald-900/50">
            <div className="flex items-center justify-between pb-1.5 border-b border-emerald-900/50">
              <span className="text-[10px] font-mono font-extrabold text-emerald-400 flex items-center gap-1">
                <Sprout className="w-3 h-3" />
                AgroLink
              </span>
              <span className="text-[7px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                CM
              </span>
            </div>

            <div className="p-1.5 rounded-lg bg-slate-900/80 border border-emerald-800/40 space-y-1 my-1">
              <div className="flex items-center justify-between">
                <span className="text-[8px] font-bold text-white">
                  {currentLang === 'fr' ? 'Tomates Fraîches (50kg)' : 'Fresh Tomatoes (50kg)'}
                </span>
                <span className="text-[8px] font-mono text-emerald-400 font-bold">18k F</span>
              </div>
              <span className="text-[7px] text-slate-400 block">
                {currentLang === 'fr' ? 'Coopérative Foumbot • Direct' : 'Foumbot Co-op • Direct'}
              </span>
            </div>

            <div className="flex items-center justify-between text-[7px] text-slate-400 px-1">
              <span>{currentLang === 'fr' ? 'Paiement' : 'Payment'}</span>
              <span className="text-amber-400 font-mono font-semibold">Mobile Money</span>
            </div>

            <div className="w-full py-1 rounded-lg bg-emerald-800 text-center text-[8px] font-bold text-white">
              {currentLang === 'fr' ? 'Commander en direct' : 'Order from Farmer'}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 3. Web Case: TaskFlow (GitHub Full-Stack)
  if (project.id === 'taskflow') {
    return (
      <div
        className={`relative w-full ${heightClass} bg-gradient-to-br from-[#0D1527] to-[#060913] p-4 flex flex-col justify-center overflow-hidden rounded-t-2xl`}
      >
        <div className="relative w-full h-full bg-slate-950 rounded-xl border border-slate-800 shadow-2xl flex flex-col overflow-hidden">
          <div className="h-7 bg-slate-900 border-b border-slate-800 px-3 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-red-500/80" />
              <span className="w-2 h-2 rounded-full bg-amber-500/80" />
              <span className="w-2 h-2 rounded-full bg-emerald-500/80" />
            </div>
            <span className="text-[9px] font-mono text-slate-400">{project.displayUrl}</span>
            <Shield className="w-3 h-3 text-emerald-400" />
          </div>

          <div className="p-3.5 flex-1 bg-gradient-to-b from-[#0E1626] to-[#070B14] flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <CheckSquare className="w-3.5 h-3.5 text-blue-400" />
                <span className="text-xs font-bold font-sans text-white">TaskFlow Workspace</span>
              </div>
              <span className="text-[8px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 font-bold">
                Supabase RLS
              </span>
            </div>

            <div className="space-y-1.5 my-2">
              <div className="p-2 rounded-lg bg-slate-900/90 border border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  <span className="text-[9px] text-slate-200 font-medium">
                    {currentLang === 'fr' ? 'API Express & Auth JWT' : 'Express API & JWT Auth'}
                  </span>
                </div>
                <span className="text-[7px] font-mono text-emerald-400 uppercase">Done</span>
              </div>
              <div className="p-2 rounded-lg bg-slate-900/90 border border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full border-2 border-blue-400" />
                  <span className="text-[9px] text-slate-200 font-medium">
                    {currentLang === 'fr' ? 'Tableau Kanban réactif' : 'Reactive Kanban Board'}
                  </span>
                </div>
                <span className="text-[7px] font-mono text-blue-400 uppercase">Active</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[8px] text-slate-500 font-mono">
              <span>React Hook Form + Express</span>
              <span className="text-blue-400 font-bold">Open Source</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 4. Web Case: Job-App Locator (GitHub PHP + React)
  if (project.id === 'job-app') {
    return (
      <div
        className={`relative w-full ${heightClass} bg-gradient-to-br from-[#0D1527] to-[#060913] p-4 flex flex-col justify-center overflow-hidden rounded-t-2xl`}
      >
        <div className="relative w-full h-full bg-slate-950 rounded-xl border border-slate-800 shadow-2xl flex flex-col overflow-hidden">
          <div className="h-7 bg-slate-900 border-b border-slate-800 px-3 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-red-500/80" />
              <span className="w-2 h-2 rounded-full bg-amber-500/80" />
              <span className="w-2 h-2 rounded-full bg-emerald-500/80" />
            </div>
            <span className="text-[9px] font-mono text-slate-400">{project.displayUrl}</span>
            <Wrench className="w-3 h-3 text-cyan-400" />
          </div>

          <div className="p-3.5 flex-1 bg-gradient-to-b from-[#0E1626] to-[#070B14] flex flex-col justify-between">
            <div className="flex items-center gap-2 p-2 rounded-lg bg-slate-900 border border-slate-800">
              <Search className="w-3 h-3 text-blue-400 shrink-0" />
              <span className="text-[9px] text-slate-300 truncate">
                {currentLang === 'fr'
                  ? 'Électricien • Yaoundé Bastos'
                  : 'Electrician • Yaoundé Bastos'}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 my-2">
              <div className="p-2 rounded-lg bg-slate-900/90 border border-slate-800 space-y-1">
                <span className="text-[8px] text-blue-400 font-mono flex items-center gap-1">
                  <MapPin className="w-2.5 h-2.5" />
                  1.2 km
                </span>
                <span className="text-[9px] font-bold text-white block">
                  {currentLang === 'fr' ? 'Artisan Vérifié' : 'Verified Pro'}
                </span>
              </div>
              <div className="p-2 rounded-lg bg-slate-900/90 border border-slate-800 space-y-1">
                <span className="text-[8px] text-emerald-400 font-mono">REST API</span>
                <span className="text-[9px] font-bold text-white block">PHP & MySQL</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[8px] text-slate-500 font-mono">
              <span>React (Vite) + PHP Backend</span>
              <span className="text-emerald-400 font-bold">Geo-Match</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 5. Mobile Case: MYSHARP (USSD MTN / Orange / Nexttel + QR Code)
  if (project.id === 'mysharp') {
    return (
      <div
        className={`relative w-full ${heightClass} bg-gradient-to-br from-[#0B1528] to-[#050A14] flex items-center justify-center p-4 overflow-hidden rounded-t-2xl`}
      >
        <div className="absolute inset-0 bg-cyan-500/10 blur-2xl pointer-events-none" />
        <div className="relative w-44 sm:w-48 h-56 sm:h-60 bg-slate-950 rounded-[30px] border-4 border-slate-700/80 shadow-2xl p-2.5 flex flex-col justify-between overflow-hidden">
          <div className="w-14 h-3 bg-slate-800 rounded-full mx-auto mb-2 shrink-0" />
          <div className="w-full flex-1 bg-[#0A101D] rounded-2xl p-2.5 flex flex-col justify-between overflow-hidden border border-slate-800/80">
            <div className="flex items-center justify-between pb-1.5 border-b border-slate-800">
              <span className="text-[10px] font-mono font-extrabold text-cyan-400">MYSHARP</span>
              <QrCode className="w-3.5 h-3.5 text-cyan-400" />
            </div>

            <div className="flex items-center gap-1 my-1">
              <span className="text-[7px] font-mono font-bold px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300">
                MTN
              </span>
              <span className="text-[7px] font-mono font-bold px-1.5 py-0.5 rounded bg-orange-500/20 text-orange-300">
                Orange
              </span>
              <span className="text-[7px] font-mono font-bold px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300">
                Nexttel
              </span>
            </div>

            <div className="p-1.5 rounded-lg bg-slate-900/90 border border-slate-800 space-y-1">
              <div className="flex items-center justify-between text-[8px]">
                <span className="text-slate-300 font-medium">
                  {currentLang === 'fr' ? 'Forfait & MoMo' : 'Bundles & MoMo'}
                </span>
                <span className="font-mono text-cyan-400 font-bold">*126#</span>
              </div>
              <div className="flex items-center justify-between text-[8px]">
                <span className="text-slate-300 font-medium">
                  {currentLang === 'fr' ? 'Orange Money' : 'Orange Money'}
                </span>
                <span className="font-mono text-orange-400 font-bold">#150#</span>
              </div>
            </div>

            <div className="w-full py-1 rounded-lg bg-cyan-800 flex items-center justify-center gap-1 text-[8px] font-bold text-white">
              <PhoneCall className="w-2.5 h-2.5" />
              <span>{currentLang === 'fr' ? 'USSD & Code QR' : 'USSD & QR Code'}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 6. Concept: SaaS Analytics Dashboard
  if (project.id === 'saas-analytics-dashboard') {
    return (
      <div
        className={`relative w-full ${heightClass} bg-gradient-to-br from-[#0D1527] to-[#060913] p-4 flex flex-col justify-center overflow-hidden rounded-t-2xl`}
      >
        <div className="relative w-full h-full bg-slate-950 rounded-xl border border-slate-800 shadow-2xl flex flex-col overflow-hidden">
          <div className="h-7 bg-slate-900 border-b border-slate-800 px-3 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-red-500/80" />
              <span className="w-2 h-2 rounded-full bg-amber-500/80" />
              <span className="w-2 h-2 rounded-full bg-emerald-500/80" />
            </div>
            <span className="text-[9px] font-mono text-slate-400">{project.displayUrl}</span>
            <div className="w-4" />
          </div>

          <div className="p-3.5 flex-1 bg-gradient-to-b from-[#0E1626] to-[#070B14] flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-blue-400" />
                <span className="text-xs font-bold font-sans text-white">
                  {currentLang === 'fr' ? 'Télémétrie Revenus' : 'Revenue Telemetry'}
                </span>
              </div>
              <span className="text-[9px] font-mono text-emerald-400 font-bold">+28.4% MRR</span>
            </div>

            <div className="flex items-end gap-1.5 h-16 pt-2 pb-1 px-2 bg-slate-900/60 rounded-lg border border-slate-800">
              {[40, 65, 50, 85, 70, 95, 60, 80, 100].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 bg-blue-500/35 hover:bg-blue-500 rounded-t transition-all"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>

            <div className="flex items-center justify-between text-[8px] text-slate-500 font-mono">
              <span>{currentLang === 'fr' ? 'Analytique interactive' : 'Interactive Telemetry'}</span>
              <span className="text-blue-400">Live WebSockets</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 7. Concept: E-commerce Platform
  if (project.id === 'ecommerce-platform') {
    return (
      <div
        className={`relative w-full ${heightClass} bg-gradient-to-br from-[#0D1527] to-[#060913] p-4 flex flex-col justify-center overflow-hidden rounded-t-2xl`}
      >
        <div className="relative w-full h-full bg-slate-950 rounded-xl border border-slate-800 shadow-2xl flex flex-col overflow-hidden">
          <div className="h-7 bg-slate-900 border-b border-slate-800 px-3 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-red-500/80" />
              <span className="w-2 h-2 rounded-full bg-amber-500/80" />
              <span className="w-2 h-2 rounded-full bg-emerald-500/80" />
            </div>
            <span className="text-[9px] font-mono text-slate-400">{project.displayUrl}</span>
            <ShoppingBag className="w-3 h-3 text-blue-400" />
          </div>

          <div className="p-3.5 flex-1 bg-gradient-to-b from-[#0E1626] to-[#070B14] flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-white">
                {currentLang === 'fr' ? 'Catalogue & Panier' : 'Storefront & Cart'}
              </span>
              <span className="text-[8px] font-mono px-2 py-0.5 rounded bg-purple-500/20 text-purple-300">
                {currentLang === 'fr' ? 'Concept UX' : 'UX Concept'}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 my-2">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="p-2 rounded-lg bg-slate-900/90 border border-slate-800 space-y-1.5"
                >
                  <div className="w-full h-6 rounded bg-blue-500/15 border border-blue-500/20" />
                  <div className="w-3/4 h-1.5 rounded bg-slate-700" />
                  <div className="w-1/2 h-1.5 rounded bg-emerald-500/40" />
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between text-[8px] text-slate-500 font-mono">
              <span>{currentLang === 'fr' ? 'Paiement Mobile Money & Carte' : 'Card & Mobile Money Checkout'}</span>
              <span className="text-emerald-400 font-bold">Fast UI</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 8. Concept: Business Management System & Default Fallback
  return (
    <div
      className={`relative w-full ${heightClass} bg-gradient-to-br from-[#0D1527] to-[#060913] p-4 flex flex-col justify-center overflow-hidden rounded-t-2xl`}
    >
      <div className="relative w-full h-full bg-slate-950 rounded-xl border border-slate-800 shadow-2xl flex flex-col overflow-hidden">
        <div className="h-7 bg-slate-900 border-b border-slate-800 px-3 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-red-500/80" />
            <span className="w-2 h-2 rounded-full bg-amber-500/80" />
            <span className="w-2 h-2 rounded-full bg-emerald-500/80" />
          </div>
          <span className="text-[9px] font-mono text-slate-400">
            {project.displayUrl || `system.${project.id}.io`}
          </span>
          <Briefcase className="w-3 h-3 text-blue-400" />
        </div>

        <div className="p-4 flex-1 bg-gradient-to-b from-[#0E1626] to-[#070B14] flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-white font-mono">{project.title}</span>
            <span className="text-[8px] font-mono px-2 py-0.5 rounded bg-purple-500/20 text-purple-300">
              {currentLang === 'fr' ? 'Concept ERP' : 'ERP Concept'}
            </span>
          </div>

          <div className="space-y-1.5 my-2">
            <div className="p-2 rounded bg-slate-900 border border-slate-800 flex items-center justify-between">
              <span className="text-[8px] text-slate-300">
                {currentLang === 'fr' ? 'Facturation & Devis' : 'Quotes & Invoicing'}
              </span>
              <span className="text-[8px] font-mono text-emerald-400">RBAC</span>
            </div>
            <div className="p-2 rounded bg-slate-900 border border-slate-800 flex items-center justify-between">
              <span className="text-[8px] text-slate-300">
                {currentLang === 'fr' ? 'Alertes Stock PME' : 'Inventory Alerts'}
              </span>
              <span className="text-[8px] font-mono text-blue-400">PostgreSQL</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[8px] text-slate-500 font-mono">
            <span>{currentLang === 'fr' ? 'Architecture Modulaire' : 'Modular Architecture'}</span>
            <span className="text-emerald-400">PostgreSQL + Express</span>
          </div>
        </div>
      </div>
    </div>
  );
};
