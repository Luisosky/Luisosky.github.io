import { useState, useEffect, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePageTitle } from '../hooks/usePageTitle';
import { useLanguage, type Language } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { CONTENT } from '../data/content';
import { GALLERY_PHOTOS, type GalleryCategory, type GalleryPhoto } from '../data/gallery';
import { FadeInSection } from '../utils/FadeInSection';
import { Portal } from '../utils/Portal';

const CATEGORY_ORDER: GalleryCategory[] = ['all', 'animals', 'places', 'portraits', 'moments'];

const CATEGORY_BADGE_CLASSES: Record<GalleryPhoto['category'], string> = {
  animals: 'bg-amber-400/90 text-neutral-950',
  places: 'bg-sky-500/90 text-white',
  portraits: 'bg-purple-500/90 text-white',
  moments: 'bg-emerald-400/90 text-neutral-950',
};

interface GalleryTileProps {
  photo: GalleryPhoto;
  index: number;
  lang: Language;
  categoryLabel: string;
  onSelect: () => void;
}

const GalleryTile = ({ photo, index, lang, categoryLabel, onSelect }: GalleryTileProps) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.03, 0.45) }}
      className="group relative block w-full break-inside-avoid mb-4 overflow-hidden rounded-xl border border-gray-200 dark:border-gray-800 hover:border-gray-400 dark:hover:border-gray-600 bg-gray-100 dark:bg-neutral-900 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 transition-colors"
      aria-label={photo.caption[lang]}
    >
      {!loaded && (
        <div
          className="w-full animate-pulse bg-gray-200 dark:bg-neutral-800"
          style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
        />
      )}

      <img
        src={photo.src}
        alt={photo.caption[lang]}
        width={photo.width}
        height={photo.height}
        loading={index < 6 ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={`w-full h-auto block object-cover transition-all duration-500 ease-out group-hover:scale-[1.04] ${
          loaded ? 'opacity-100' : 'opacity-0 absolute inset-0'
        }`}
        draggable={false}
      />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-3.5">
        <div className="flex items-start justify-between gap-2">
          <span
            className={`text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full ${CATEGORY_BADGE_CLASSES[photo.category]}`}
          >
            {categoryLabel}
          </span>

          <span className="p-1.5 rounded-full bg-black/50 text-white/90 backdrop-blur-sm">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
              />
            </svg>
          </span>
        </div>

        <div>
          <p className="text-sm font-medium text-white leading-snug">{photo.caption[lang]}</p>
          {photo.date && (
            <p className="text-[11px] text-gray-300 mt-0.5">{photo.date[lang]}</p>
          )}
        </div>
      </div>
    </motion.button>
  );
};

const Gallery = () => {
  const { lang } = useLanguage();
  const { currentTheme } = useTheme();
  const t = CONTENT[lang];
  const g = t.gallery;

  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  usePageTitle(t.pageTitles.gallery);

  const counts = useMemo(() => {
    const map: Record<GalleryCategory, number> = {
      all: GALLERY_PHOTOS.length,
      animals: 0,
      places: 0,
      portraits: 0,
      moments: 0,
    };
    for (const p of GALLERY_PHOTOS) {
      map[p.category] += 1;
    }
    return map;
  }, []);

  const filteredPhotos = useMemo(() => {
    if (activeCategory === 'all') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((photo) => photo.category === activeCategory);
  }, [activeCategory]);

  const handleCategoryChange = (category: GalleryCategory) => {
    setActiveCategory(category);
    setActiveIndex(null);
  };

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || filteredPhotos.length === 0) return null;
      return (prev - 1 + filteredPhotos.length) % filteredPhotos.length;
    });
  }, [filteredPhotos.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || filteredPhotos.length === 0) return null;
      return (prev + 1) % filteredPhotos.length;
    });
  }, [filteredPhotos.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') showPrev();
      if (event.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const activePhoto = activeIndex !== null ? filteredPhotos[activeIndex] ?? null : null;

  return (
    <div className="space-y-6">
      <FadeInSection>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <div>
            <motion.h1 className="text-3xl font-bold">{g.heading}</motion.h1>
            <motion.p className="text-sm sm:text-base leading-relaxed mt-1">
              {g.subheading}
            </motion.p>
          </div>
          <span
            className="self-start sm:self-auto text-xs font-medium px-2.5 py-1 rounded-full text-gray-700 dark:text-gray-300 shrink-0"
            style={{ backgroundColor: currentTheme.nav.bubble }}
          >
            {filteredPhotos.length} {g.photoCountLabel}
          </span>
        </div>
      </FadeInSection>

      <FadeInSection delay={0.1}>
        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORY_ORDER.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryChange(category)}
                className={`relative px-3 py-1.5 text-xs sm:text-sm rounded-lg transition-colors flex items-center gap-1.5 ${
                  isSelected
                    ? 'text-gray-900 dark:text-white font-medium'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                <span>{g.categories[category]}</span>
                <span className="text-[11px] opacity-65">{counts[category]}</span>
                {isSelected && (
                  <motion.div
                    layoutId="galleryFilter"
                    className="absolute inset-0 rounded-lg -z-10"
                    style={{ backgroundColor: currentTheme.nav.bubble }}
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </FadeInSection>

      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 pb-4">
        {filteredPhotos.map((photo, index) => (
          <GalleryTile
            key={photo.id}
            photo={photo}
            index={index}
            lang={lang}
            categoryLabel={g.categories[photo.category]}
            onSelect={() => setActiveIndex(index)}
          />
        ))}
      </div>

      <Portal>
        <AnimatePresence>
          {activePhoto && activeIndex !== null && (
            <motion.div
              key="gallery-lightbox"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeLightbox}
              className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
              role="dialog"
              aria-modal="true"
              aria-label={activePhoto.caption[lang]}
            >
              <button
                type="button"
                onClick={closeLightbox}
                aria-label={g.closeLabel}
                className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>

              {filteredPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      showPrev();
                    }}
                    aria-label={g.prevLabel}
                    className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 19l-7-7 7-7"
                      />
                    </svg>
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      showNext();
                    }}
                    aria-label={g.nextLabel}
                    className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </button>
                </>
              )}

              <div
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-4xl w-full flex flex-col items-center gap-3"
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activePhoto.id}
                    src={activePhoto.src}
                    alt={activePhoto.caption[lang]}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.18 }}
                    className="max-h-[78vh] max-w-full w-auto object-contain rounded-xl shadow-2xl select-none"
                    draggable={false}
                  />
                </AnimatePresence>

                <div className="flex flex-wrap items-center justify-center gap-2.5 text-center">
                  <span
                    className={`text-[10px] uppercase tracking-wider font-semibold px-2.5 py-0.5 rounded-full ${CATEGORY_BADGE_CLASSES[activePhoto.category]}`}
                  >
                    {g.categories[activePhoto.category]}
                  </span>
                  <span className="text-sm font-medium text-white">
                    {activePhoto.caption[lang]}
                  </span>
                  {activePhoto.date && (
                    <span className="text-xs text-gray-400">· {activePhoto.date[lang]}</span>
                  )}
                  <span className="text-xs text-gray-400">
                    ({activeIndex + 1} / {filteredPhotos.length})
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Portal>
    </div>
  );
};

export default Gallery;
