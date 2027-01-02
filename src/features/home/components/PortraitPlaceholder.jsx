import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import {
  m,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { Camera, RefreshCw } from 'lucide-react';
import { personalInfo } from '../../../shared/constants/personalInfo';

const CYCLE_DURATION_MS = 12000;

export const PortraitPlaceholder = ({ className = '' }) => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language?.startsWith('en') ? 'en' : 'fr';
  const [imageError, setImageError] = useState(false);
  const [photoStyle, setPhotoStyle] = useState('executive');
  const [cycleKey, setCycleKey] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  // Fallback timer synced with the 12s rotating border cycle
  // (works even if tab animation events are throttled)
  useEffect(() => {
    if (prefersReducedMotion) return undefined;
    const timer = window.setInterval(() => {
      setPhotoStyle((prev) => (prev === 'executive' ? 'casual' : 'executive'));
    }, CYCLE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [cycleKey, prefersReducedMotion]);

  // 3D Mouse-Tracking Tilt Springs
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 22 });

  const rotateX = useTransform(smoothY, [0, 1], [10, -10]);
  const rotateY = useTransform(smoothX, [0, 1], [-10, 10]);
  const sheenX = useTransform(smoothX, [0, 1], ['0%', '100%']);
  const sheenY = useTransform(smoothY, [0, 1], ['0%', '100%']);
  const sheenBackground = useTransform(
    [sheenX, sheenY],
    ([x, y]) =>
      `radial-gradient(280px circle at ${x} ${y}, rgba(103,232,249,0.28), transparent 65%)`
  );

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const handleManualSwitch = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setPhotoStyle((prev) => (prev === 'executive' ? 'casual' : 'executive'));
    // Restart the 12s auto-switch cycle cleanly after a manual click
    setCycleKey((k) => k + 1);
  };

  const isExecutive = photoStyle === 'executive';

  return (
    <div
      className={`relative group ${className}`}
      style={{ perspective: 1100 }}
    >
      {/* Gentle floating motion wrapper */}
      <m.div
        animate={prefersReducedMotion ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* 3D Tiltable Card */}
        <m.div
          ref={cardRef}
          onMouseEnter={() => setIsHovered(true)}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={prefersReducedMotion ? undefined : { rotateX, rotateY }}
          className="relative"
        >
          {/* Ambient pulsing glow behind portrait */}
          <div
            aria-hidden="true"
            className="absolute -inset-5 bg-gradient-to-tr from-blue-700/35 via-cyan-500/20 to-sky-400/35 rounded-[2.5rem] blur-2xl opacity-75 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none animate-orb-drift"
          />

          {/* Rotating Conic Gradient Border Frame (12s = 1 full cycle) */}
          <div className="relative w-64 h-80 sm:w-80 sm:h-[400px] lg:w-[344px] lg:h-[436px] rounded-[1.85rem] p-[2px] overflow-hidden shadow-2xl shadow-blue-950/25 dark:shadow-black/60">
            <div
              key={cycleKey}
              aria-hidden="true"
              className="absolute -inset-[60%] animate-spin-slow bg-[conic-gradient(from_0deg,transparent_0deg,#2563eb_90deg,#22d3ee_180deg,transparent_270deg,#3b82f6_360deg)] opacity-80 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            />

            <div className="relative w-full h-full rounded-[1.72rem] bg-white dark:bg-[#0B1324] p-2 overflow-hidden">
              {!imageError ? (
                <div className="relative w-full h-full rounded-[1.35rem] overflow-hidden bg-slate-900">
                  {/* Photo 1: Studio / Executive */}
                  <div
                    aria-hidden={!isExecutive}
                    style={{
                      opacity: isExecutive ? 1 : 0,
                      transform: isExecutive ? 'scale(1)' : 'scale(1.05)',
                      zIndex: isExecutive ? 2 : 1,
                    }}
                    className="absolute inset-0 w-full h-full transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-none"
                  >
                    <picture className="block w-full h-full">
                      <source
                        type="image/avif"
                        srcSet="/portrait-384.avif 384w, /portrait-640.avif 640w"
                        sizes="(max-width: 639px) 256px, (max-width: 1023px) 320px, 344px"
                      />
                      <source srcSet="/portrait.webp" type="image/webp" />
                      <img
                        src="/portrait.jpg"
                        width={1254}
                        height={1254}
                        alt={
                          currentLang === 'fr'
                            ? `Portrait de ${personalInfo.name}, développeur web et mobile à Yaoundé`
                            : `Portrait of ${personalInfo.name}, web and mobile developer`
                        }
                        onError={() => setImageError(true)}
                        className="w-full h-full object-cover object-top"
                        loading="eager"
                        fetchPriority="high"
                      />
                    </picture>
                  </div>

                  {/* Photo 2: Casual */}
                  <div
                    aria-hidden={isExecutive}
                    style={{
                      opacity: isExecutive ? 0 : 1,
                      transform: isExecutive ? 'scale(1.05)' : 'scale(1)',
                      zIndex: isExecutive ? 1 : 2,
                    }}
                    className="absolute inset-0 w-full h-full transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-none"
                  >
                    <picture className="block w-full h-full">
                      <source
                        type="image/avif"
                        srcSet="/portrait-casual-384.avif 384w, /portrait-casual-640.avif 640w"
                        sizes="(max-width: 639px) 256px, (max-width: 1023px) 320px, 344px"
                      />
                      <source srcSet="/portrait-casual.webp" type="image/webp" />
                      <img
                        src="/portrait-casual.jpg"
                        width={1254}
                        height={1254}
                        alt={
                          currentLang === 'fr'
                            ? `Portrait décontracté de ${personalInfo.name}`
                            : `Casual portrait of ${personalInfo.name}`
                        }
                        onError={() => setImageError(true)}
                        className="w-full h-full object-cover object-top"
                        loading="eager"
                      />
                    </picture>
                  </div>

                  {/* Dynamic Cursor Glossy Sheen */}
                  {!prefersReducedMotion && (
                    <m.div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
                      style={{
                        opacity: isHovered ? 0.5 : 0,
                        background: sheenBackground,
                      }}
                    />
                  )}

                  {/* Bottom gradient vignette */}
                  <div className="absolute inset-x-0 bottom-0 z-10 h-28 bg-gradient-to-t from-[#050A14]/80 via-[#050A14]/25 to-transparent pointer-events-none" />

                  {/* Floating Bottom Info Bar */}
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 z-20 flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#050A14]/75 backdrop-blur-md border border-white/15 text-white shadow-lg pointer-events-none">
                    <span className="flex items-center gap-2 text-xs font-medium">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span>{personalInfo.city[currentLang]}</span>
                    </span>
                    <span className="text-[11px] font-mono text-cyan-300 font-semibold">
                      {t('hero.experienceShort')}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="w-full h-full rounded-[1.35rem] bg-slate-50 dark:bg-[#050A14] flex flex-col items-center justify-center p-6 text-center">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-700 to-cyan-500 flex items-center justify-center text-white text-2xl font-extrabold font-mono mb-4">
                    Yd
                  </div>
                  <span className="font-bold text-slate-900 dark:text-white">{personalInfo.brand}</span>
                  <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
                    <Camera className="w-3.5 h-3.5" />
                    <span>portrait.jpg</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Style Switch Button — OUTSIDE overflow-hidden & preserve-3d so clicks always work */}
          {!imageError && (
            <button
              type="button"
              onClick={handleManualSwitch}
              title={t('hero.portraitToggleTitle')}
              aria-label={`${
                isExecutive ? t('hero.portraitStyleStudio') : t('hero.portraitStyleCasual')
              } — ${t('hero.portraitToggleTitle')}`}
              className="absolute top-5 right-5 z-40 pointer-events-auto flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#050A14]/85 hover:bg-[#050A14] backdrop-blur-md border border-cyan-400/40 text-white text-[11px] font-mono shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <RefreshCw
                className={`w-3 h-3 text-cyan-400 transition-transform duration-500 ${
                  isExecutive ? 'rotate-0' : 'rotate-180'
                }`}
              />
              <span>
                {isExecutive
                  ? t('hero.portraitStyleStudio')
                  : t('hero.portraitStyleCasual')}
              </span>
            </button>
          )}
        </m.div>
      </m.div>
    </div>
  );
};
