import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Camera, RefreshCw } from 'lucide-react';
import { personalInfo } from '../../../shared/constants/personalInfo';

export const PortraitPlaceholder = ({ className = '' }) => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language?.startsWith('en') ? 'en' : 'fr';
  const [imageError, setImageError] = useState(false);
  const [photoStyle, setPhotoStyle] = useState('executive');

  const currentPortraitWebp = photoStyle === 'executive' ? '/portrait.webp' : '/portrait-casual.webp';
  const currentPortraitJpg = photoStyle === 'executive' ? '/portrait.jpg' : '/portrait-casual.jpg';
  const currentPortraitBase = photoStyle === 'executive' ? '/portrait' : '/portrait-casual';

  const toggleStyle = () => {
    setPhotoStyle((prev) => (prev === 'executive' ? 'casual' : 'executive'));
  };

  return (
    <div className={`relative group ${className}`}>
      {/* Subtle deep blue & cyan ambient halo */}
      <div
        aria-hidden="true"
        className="absolute -inset-4 bg-gradient-to-tr from-blue-700/25 via-transparent to-cyan-400/25 rounded-[2rem] blur-2xl opacity-70 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
      />

      <div className="relative w-64 h-80 sm:w-80 sm:h-[400px] lg:w-[340px] lg:h-[430px] rounded-[1.75rem] bg-white dark:bg-[#0B1324] p-2 border border-slate-200/90 dark:border-[#1A2B4C] shadow-2xl shadow-slate-900/10 dark:shadow-black/50 overflow-hidden">
        {!imageError ? (
          <div className="relative w-full h-full rounded-[1.3rem] overflow-hidden bg-slate-900">
            <picture>
              <source
                type="image/avif"
                srcSet={`${currentPortraitBase}-384.avif 384w, ${currentPortraitBase}-640.avif 640w`}
                sizes="(max-width: 639px) 256px, (max-width: 1023px) 320px, 340px"
              />
              <source srcSet={currentPortraitWebp} type="image/webp" />
              <img
                src={currentPortraitJpg}
                width={1254}
                height={1254}
                alt={
                  currentLang === 'fr'
                    ? `Portrait de ${personalInfo.name}, développeur web et mobile à Yaoundé`
                    : `Portrait of ${personalInfo.name}, web and mobile developer`
                }
                onError={() => setImageError(true)}
                className="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                loading="eager"
                fetchPriority="high"
              />
            </picture>

            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#050A14]/75 via-[#050A14]/20 to-transparent pointer-events-none" />

            <button
              onClick={toggleStyle}
              title={t('hero.portraitToggleTitle')}
              aria-label={`${
                photoStyle === 'executive' ? t('hero.portraitStyleStudio') : t('hero.portraitStyleCasual')
              } — ${t('hero.portraitToggleTitle')}`}
              className="absolute top-3 right-3 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#050A14]/70 hover:bg-[#050A14]/90 backdrop-blur-md border border-white/15 text-white text-[11px] font-mono transition-all active:scale-95 cursor-pointer"
            >
              <RefreshCw className="w-3 h-3 text-cyan-400" />
              <span>
                {photoStyle === 'executive'
                  ? t('hero.portraitStyleStudio')
                  : t('hero.portraitStyleCasual')}
              </span>
            </button>

            <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between px-3.5 py-2 rounded-xl bg-[#050A14]/75 backdrop-blur-md border border-white/10 text-white">
              <span className="text-xs font-medium">{personalInfo.city[currentLang]}</span>
              <span className="text-[11px] font-mono text-cyan-300 font-semibold">
                {t('hero.experienceShort')}
              </span>
            </div>
          </div>
        ) : (
          <div className="w-full h-full rounded-[1.3rem] bg-slate-50 dark:bg-[#050A14] flex flex-col items-center justify-center p-6 text-center">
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
  );
};
