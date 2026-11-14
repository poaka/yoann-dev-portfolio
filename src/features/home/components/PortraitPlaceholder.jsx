import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Camera, RefreshCw } from 'lucide-react';
import { personalInfo } from '../../../shared/constants/personalInfo';

export const PortraitPlaceholder = ({ className = '' }) => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language?.startsWith('en') ? 'en' : 'fr';

  const [imageError, setImageError] = useState(false);
  const [photoStyle, setPhotoStyle] = useState('executive'); // 'executive' | 'casual'

  const currentPortraitWebp = photoStyle === 'executive' ? '/portrait.webp' : '/portrait-casual.webp';
  const currentPortraitJpg = photoStyle === 'executive' ? '/portrait.jpg' : '/portrait-casual.jpg';
  const currentPortraitBase = photoStyle === 'executive' ? '/portrait' : '/portrait-casual';

  const toggleStyle = () => {
    setPhotoStyle((prev) => (prev === 'executive' ? 'casual' : 'executive'));
  };

  return (
    <div className={`relative group ${className}`}>
      {/* Outer ambient glow matching royal blue & navy tones */}
      <div className="absolute -inset-2 bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-400 rounded-3xl blur-2xl opacity-35 group-hover:opacity-55 transition duration-500" />

      {/* Border & card container */}
      <div className="relative w-64 h-80 sm:w-72 sm:h-96 md:w-80 md:h-[420px] rounded-2xl bg-gradient-to-b from-slate-100 to-white dark:from-[#0E1626] dark:to-[#070B14] p-2 border border-slate-300 dark:border-[#1E2D4A] shadow-2xl overflow-hidden flex flex-col items-center justify-between">
        {!imageError ? (
          <div className="relative w-full h-full rounded-xl overflow-hidden bg-slate-900">
            <picture>
              <source
                type="image/avif"
                srcSet={`${currentPortraitBase}-384.avif 384w, ${currentPortraitBase}-640.avif 640w`}
                sizes="(max-width: 639px) 256px, (max-width: 767px) 288px, 320px"
              />
              <source srcSet={currentPortraitWebp} type="image/webp" />
              <img
                src={currentPortraitJpg}
                width={1254}
                height={1254}
                alt={currentLang === 'fr'
                  ? `Portrait de ${personalInfo.name}, d\u00e9veloppeur web et mobile \u00e0 Yaound\u00e9`
                  : `Portrait of ${personalInfo.name}, web and mobile developer`}
                onError={() => setImageError(true)}
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                loading="eager"
                fetchPriority="high"
              />
            </picture>

            {/* Subtle Gradient Shadow Overlay at bottom of image */}
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />

            {/* Quick Portrait Variant Toggle Pill */}
            <button
              onClick={toggleStyle}
              title={t('hero.portraitToggleTitle')}
              aria-label={`${photoStyle === 'executive' ? t('hero.portraitStyleStudio') : t('hero.portraitStyleCasual')} — ${t('hero.portraitToggleTitle')}`}
              className="absolute top-3 right-3 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-950/75 hover:bg-slate-900 backdrop-blur-md border border-white/20 text-white text-[11px] font-mono tracking-wide shadow-lg transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <RefreshCw className="w-3 h-3 text-cyan-400" />
              <span>
                {photoStyle === 'executive'
                  ? t('hero.portraitStyleStudio')
                  : t('hero.portraitStyleCasual')}
              </span>
            </button>
          </div>
        ) : (
          /* High-aesthetic professional monogram fallback */
          <div className="w-full h-full rounded-xl bg-slate-50 dark:bg-[#0A101D] border border-dashed border-slate-300 dark:border-slate-800 flex flex-col items-center justify-center p-6 text-center">
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-900 flex items-center justify-center text-white text-3xl font-extrabold font-mono shadow-lg shadow-blue-600/30 mb-4 group-hover:scale-105 transition-transform">
              YP
            </div>

            <span className="font-extrabold text-base text-slate-900 dark:text-white tracking-tight">
              {personalInfo.name}
            </span>

            <span className="text-xs font-mono text-blue-600 dark:text-blue-400 mt-1 uppercase tracking-wider">
              {personalInfo.brand}
            </span>

            <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800/80 flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
              <Camera className="w-3.5 h-3.5" />
              <span>public/portrait.jpg</span>
            </div>
          </div>
        )}

        {/* Status Pill on bottom corner */}
        <div className="absolute bottom-4 left-4 right-4 bg-white/90 dark:bg-[#070B14]/90 backdrop-blur-md py-2.5 px-3.5 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-mono font-medium text-slate-800 dark:text-slate-200">
              {personalInfo.location[currentLang]}
            </span>
          </div>
          <span className="text-[11px] font-mono text-blue-600 dark:text-blue-400 font-semibold">
            {t('hero.experienceShort')}
          </span>
        </div>
      </div>
    </div>
  );
};
