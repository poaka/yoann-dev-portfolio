import React, { useState, useRef } from 'react';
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

export const PortraitPlaceholder = ({ className = '' }) => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language?.startsWith('en') ? 'en' : 'fr';
  const [imageError, setImageError] = useState(false);
  const [photoStyle, setPhotoStyle] = useState('executive');
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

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

  const toggleStyle = () => {
    setPhotoStyle((prev) => (prev === 'executive' ? 'casual' : 'executive'));
  };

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
          style={
            prefersReducedMotion
              ? undefined
              : { rotateX, rotateY, transformStyle: 'preserve-3d' }
          }
          className="relative"
        >
          {/* Ambient pulsing glow behind portrait */}
          <div
            aria-hidden="true"
            className="absolute -inset-5 bg-gradient-to-tr from-blue-700/35 via-cyan-500/20 to-sky-400/35 rounded-[2.5rem] blur-2xl opacity-75 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none animate-orb-drift"
          />

          {/* Rotating Conic Gradient Border Frame */}
          <div className="relative w-64 h-80 sm:w-80 sm:h-[400px] lg:w-[344px] lg:h-[436px] rounded-[1.85rem] p-[2px] overflow-hidden shadow-2xl shadow-blue-950/25 dark:shadow-black/60">
            <div
              aria-hidden="true"
              className="absolute -inset-[60%] animate-spin-slow bg-[conic-gradient(from_0deg,transparent_0deg,#2563eb_90deg,#22d3ee_180deg,transparent_270deg,#3b82f6_360deg)] opacity-75 group-hover:opacity-100 transition-opacity duration-500"
            />

            <div className="relative w-full h-full rounded-[1.72rem] bg-white dark:bg-[#0B1324] p-2 overflow-hidden">
              {!imageError ? (
                <div className="relative w-full h-full rounded-[1.35rem] overflow-hidden bg-slate-900">
                  {/* Stack both pictures so switching is instant, smooth, and 100% reliable */}
                  <m.div
                    initial={false}
                    animate={{
                      opacity: photoStyle === 'executive' ? 1 : 0,
                      scale: photoStyle === 'executive' ? 1 : 1.04,
                    }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    aria-hidden={photoStyle !== 'executive'}
                    className="absolute inset-0 w-full h-full"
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
                        className="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                        loading="eager"
                        fetchPriority="high"
                      />
                    </picture>
                  </m.div>

                  <m.div
                    initial={false}
                    animate={{
                      opacity: photoStyle === 'casual' ? 1 : 0,
                      scale: photoStyle === 'casual' ? 1 : 1.04,
                    }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    aria-hidden={photoStyle !== 'casual'}
                    className="absolute inset-0 w-full h-full"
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
                        className="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                        loading="eager"
                      />
                    </picture>
                  </m.div>

                  {/* Dynamic Cursor Glossy Sheen */}
                  {!prefersReducedMotion && (
                    <m.div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
                      style={{
                        opacity: isHovered ? 0.55 : 0,
                        background: sheenBackground,
                      }}
                    />
                  )}

                  <div className="absolute inset-x-0 bottom-0 z-10 h-28 bg-gradient-to-t from-[#050A14]/80 via-[#050A14]/25 to-transparent pointer-events-none" />

                  {/* Style Switch Button */}
                  <m.button
                    type="button"
                    whileHover={{ scale: 1.07 }}
                    whileTap={{ scale: 0.92 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleStyle();
                    }}
                    title={t('hero.portraitToggleTitle')}
                    aria-label={`${
                      photoStyle === 'executive' ? t('hero.portraitStyleStudio') : t('hero.portraitStyleCasual')
                    } — ${t('hero.portraitToggleTitle')}`}
                    className="absolute top-3 right-3 z-30 pointer-events-auto flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#050A14]/80 hover:bg-[#050A14] backdrop-blur-md border border-white/25 text-white text-[11px] font-mono shadow-lg cursor-pointer"
                  >
                    <m.span
                      animate={{ rotate: photoStyle === 'executive' ? 0 : 180 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="flex"
                    >
                      <RefreshCw className="w-3 h-3 text-cyan-400" />
                    </m.span>
                    <span>
                      {photoStyle === 'executive'
                        ? t('hero.portraitStyleStudio')
                        : t('hero.portraitStyleCasual')}
                    </span>
                  </m.button>

                  {/* Floating Bottom Info Bar */}
                  <m.div
                    initial={{ y: 12, opacity: 0.85 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute bottom-3.5 left-3.5 right-3.5 z-20 flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#050A14]/75 backdrop-blur-md border border-white/15 text-white shadow-lg"
                  >
                    <span className="flex items-center gap-2 text-xs font-medium">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span>{personalInfo.city[currentLang]}</span>
                    </span>
                    <span className="text-[11px] font-mono text-cyan-300 font-semibold">
                      {t('hero.experienceShort')}
                    </span>
                  </m.div>
                </div>
              ) : (
                <div className="w-full h-full rounded-[1.35rem] bg-slate-50 dark:bg-[#050A14] flex flex-col items-center justify-center p-6 text-center">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-700 to-cyan-500 flex items-center justify-center text-white text-2xl font-extrabold font-mono mb-4">
                    YP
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
        </m.div>
      </m.div>
    </div>
  );
};
