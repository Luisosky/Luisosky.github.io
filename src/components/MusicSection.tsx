import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { CONTENT, MusicCategory, PROFILE, SPOTIFY_PLAYLIST_EMBEDS } from '../data/content';

const ACCENT_TEXT_CLASSES: Record<MusicCategory['accent'], string> = {
  emerald: 'text-emerald-500 dark:text-emerald-400',
  purple: 'text-purple-500 dark:text-purple-400',
  sky: 'text-sky-500 dark:text-sky-400',
  rose: 'text-rose-500 dark:text-rose-400',
};

export const MusicSection = () => {
  const { lang } = useLanguage();
  const { currentTheme } = useTheme();
  const t = CONTENT[lang].home.music;

  return (
    <section className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <svg
              className="w-4 h-4 text-emerald-500 dark:text-emerald-400 shrink-0"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
            </svg>
            <h2 className="text-lg font-semibold">{t.heading}</h2>
          </div>
          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-1">
            {t.subheading}
          </p>
        </div>

        <a
          href={PROFILE.spotifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="self-start sm:self-auto px-3 py-1.5 text-xs font-medium rounded-lg text-gray-900 dark:text-white transition-transform hover:scale-[1.02] shrink-0"
          style={{ backgroundColor: currentTheme.nav.bubble }}
        >
          {t.profileCta} ↗
        </a>
      </div>

      <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
        {t.summary}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {t.categories.map((category) => (
          <motion.div
            key={category.title}
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2 }}
            className="p-4 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700 transition-colors"
          >
            <span
              className={`text-[11px] uppercase tracking-wider font-medium ${ACCENT_TEXT_CLASSES[category.accent]}`}
            >
              {category.tag}
            </span>
            <h3 className="text-sm font-medium text-gray-900 dark:text-white mt-1">
              {category.title}
            </h3>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1.5 leading-relaxed">
              {category.artists}
            </p>
          </motion.div>
        ))}
      </div>

      <div className="space-y-3 pt-2">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
          {t.playlistsHeading}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {SPOTIFY_PLAYLIST_EMBEDS.map((playlist) => (
            <iframe
              key={playlist.src}
              data-testid="embed-iframe"
              title={playlist.title}
              style={{ borderRadius: '12px' }}
              src={playlist.src}
              width="100%"
              height="352"
              className="border-0"
              allowFullScreen
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
            />
          ))}
        </div>
      </div>
    </section>
  );
};
