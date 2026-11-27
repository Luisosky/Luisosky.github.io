import { motion } from 'framer-motion';
import type { HobbyItem } from '../data/content';

const HOBBY_TEXT_COLORS: Record<HobbyItem['color'], string> = {
  rose: 'text-rose-500 dark:text-rose-400',
  blue: 'text-blue-500 dark:text-blue-400',
  green: 'text-green-500 dark:text-green-400',
  purple: 'text-purple-500 dark:text-purple-400',
};

interface HobbiesSectionProps {
  hobbies: HobbyItem[];
}

export const HobbiesSection = ({ hobbies }: HobbiesSectionProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
      {hobbies.map((hobby) => {
        const inner = (
          <div>
            <h3
              className={`font-medium ${
                hobby.link
                  ? 'group-hover:text-green-500 dark:group-hover:text-green-400 transition-colors'
                  : ''
              }`}
            >
              {hobby.title}
              {hobby.link ? ' ↗' : ''}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              {hobby.description}
            </p>
            <p className={`text-xs mt-2 font-medium ${HOBBY_TEXT_COLORS[hobby.color]}`}>
              {hobby.stats}
            </p>
          </div>
        );

        return hobby.link ? (
          <motion.a
            key={hobby.title}
            href={hobby.link}
            target="_blank"
            rel="noopener noreferrer"
            className="block group py-1 transition-colors"
            whileHover={{ scale: 1.05 }}
          >
            {inner}
          </motion.a>
        ) : (
          <motion.div
            key={hobby.title}
            className="group py-1 transition-colors"
            whileHover={{ scale: 1.05 }}
          >
            {inner}
          </motion.div>
        );
      })}
    </div>
  );
};
