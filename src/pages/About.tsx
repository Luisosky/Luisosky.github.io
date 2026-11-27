import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PhotoGallery } from '../components/PhotoGallery';
import { AboutSection } from '../components/AboutSection';
import { usePageTitle } from '../hooks/usePageTitle';
import { useLanguage } from '../context/LanguageContext';
import { CONTENT } from '../data/content';
import { FadeInSection } from '../utils/FadeInSection';

// Set to `true` once personal photos are added in `src/data/photos.ts`.
const SHOW_PHOTO_GALLERY = false;

const About = () => {
  const [isMobile, setIsMobile] = useState(false);
  const { lang } = useLanguage();
  const location = useLocation();
  const t = CONTENT[lang];

  usePageTitle(t.pageTitles.about);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (!location.hash) return;
    const targetId = location.hash.slice(1);
    const timer = setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 350);
    return () => clearTimeout(timer);
  }, [location.hash]);

  return (
    <div>
      <FadeInSection>
        <motion.h1 className="text-3xl font-bold">{t.about.heading}</motion.h1>
        <motion.p
          className={`text-sm sm:text-base leading-relaxed ${
            SHOW_PHOTO_GALLERY ? 'mb-2' : 'mb-6'
          }`}
        >
          {t.about.subheading}
        </motion.p>
        {SHOW_PHOTO_GALLERY && (
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-6">
            {t.about.photoHint}
          </p>
        )}
      </FadeInSection>

      {SHOW_PHOTO_GALLERY && (
        <FadeInSection delay={0.2}>
          <PhotoGallery isMobile={isMobile} />
        </FadeInSection>
      )}

      <FadeInSection delay={SHOW_PHOTO_GALLERY ? 0.4 : 0.2}>
        <AboutSection />
      </FadeInSection>
    </div>
  );
};

export default About;
