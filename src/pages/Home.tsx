import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { usePageTitle } from '../hooks/usePageTitle';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { CONTENT } from '../data/content';
import { MusicSection } from '../components/MusicSection';
import { FadeInSection } from '../utils/FadeInSection';

const Home = () => {
  usePageTitle('');
  const { lang } = useLanguage();
  const { currentTheme } = useTheme();
  const t = CONTENT[lang].home;

  return (
    <div className="space-y-10">
      <FadeInSection>
        <section className="space-y-4">
          <motion.div
            className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <TypeAnimation
              key={lang}
              sequence={[t.greeting]}
              wrapper="h1"
              cursor={true}
              repeat={0}
              speed={50}
              style={{ display: 'inline-block' }}
            />
          </motion.div>

          <motion.p
            className="text-sm sm:text-base leading-relaxed text-gray-600 dark:text-gray-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            {t.intro}
          </motion.p>

          <motion.div
            className="flex flex-wrap items-center gap-3 pt-1"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.9 }}
          >
            <Link
              to="/about"
              className="px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg text-gray-900 dark:text-white transition-transform hover:scale-[1.02]"
              style={{ backgroundColor: currentTheme.nav.bubble }}
            >
              {t.aboutCta}
            </Link>
            <Link
              to="/contact"
              className="px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              {t.contactCta}
            </Link>
          </motion.div>
        </section>
      </FadeInSection>

      <FadeInSection delay={0.2}>
        <section className="space-y-4">
          <div>
            <h2 className="text-lg font-semibold">{t.stackTitle}</h2>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-1">
              {t.stackSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {t.stackCards.map((card) => (
              <motion.div
                key={card.title}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
                className="p-4 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700 transition-colors"
              >
                <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                  {card.title}
                </h3>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1.5 leading-relaxed">
                  {card.items}
                </p>
              </motion.div>
            ))}
          </div>
        </section>
      </FadeInSection>

      <FadeInSection delay={0.4}>
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Link
            to="/about#projects"
            className="group p-4 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700 transition-all flex flex-col justify-between"
          >
            <div>
              <span className="text-[11px] uppercase tracking-wider text-blue-500 dark:text-blue-400 font-medium">
                {t.featuredLabel}
              </span>
              <h3 className="text-sm font-medium text-gray-900 dark:text-white mt-1 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors">
                {t.featuredProjectTitle}
              </h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1.5 leading-relaxed">
                {t.featuredProjectDesc}
              </p>
            </div>
            <span className="text-xs font-medium text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white mt-3 inline-block">
              {t.featuredProjectCta}
            </span>
          </Link>

          <div className="p-4 rounded-xl border border-gray-200 dark:border-gray-800 flex flex-col justify-between">
            <div>
              <span className="text-[11px] uppercase tracking-wider text-rose-500 dark:text-rose-400 font-medium">
                {t.gamingLabel}
              </span>
              <h3 className="text-sm font-medium text-gray-900 dark:text-white mt-1">
                {t.gamingTitle}
              </h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1.5 leading-relaxed">
                {t.gamingDesc}
              </p>
            </div>
          </div>
        </section>
      </FadeInSection>

      <FadeInSection delay={0.45}>
        <div className="pb-4">
          <MusicSection />
        </div>
      </FadeInSection>
    </div>
  );
};

export default Home;
