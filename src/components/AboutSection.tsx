import { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { CONTENT, PROFILE, TimelineItem } from '../data/content';
import { Project } from './Project';
import { HobbiesSection } from './HobbiesSection';
import { sectionVariants, titleVariants } from '../utils/animations';
import { FadeInSection } from '../utils/FadeInSection';

const TIMELINE_DOT_COLORS: Record<TimelineItem['dotColor'], string> = {
  blue: 'bg-blue-500',
  green: 'bg-green-500',
  amber: 'bg-amber-400',
  red: 'bg-red-500',
};

export const AboutSection = () => {
  const { lang } = useLanguage();
  const about = CONTENT[lang].about;
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const sectionItems = [
    {
      id: 'timeline',
      title: about.sections.timeline,
      isTimeline: true,
      content: (
        <div className="space-y-4 mb-6">
          {about.timeline.map((item) => (
            <div key={item.company + item.date} className="relative">
              <div
                className={`absolute -left-[17px] top-2 w-[9px] h-[9px] rounded-full ${TIMELINE_DOT_COLORS[item.dotColor]} ring-4 ring-white dark:ring-black`}
              />
              <motion.div
                className="group py-1 transition-colors"
                whileHover={{ scale: 1.03 }}
                style={{ transformOrigin: 'left' }}
              >
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start">
                  <p className="font-medium text-gray-900 dark:text-white">{item.company}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-0.5 sm:mt-0">
                    {item.date}
                  </p>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 italic">{item.title}</p>
                <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 mt-1 space-y-1">
                  {item.description.map((desc, idx) => (
                    <li key={idx}>{desc}</li>
                  ))}
                </ul>
                {item.stack && (
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                    {item.stack}
                  </p>
                )}
              </motion.div>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: 'projects',
      title: about.sections.projects,
      isTimeline: false,
      content: (
        <div className="space-y-4">
          {about.projects.map((project) => (
            <Project key={project.title} project={project} />
          ))}
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-xs font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors pt-1"
          >
            {about.moreReposText}
          </a>
        </div>
      ),
    },
    {
      id: 'skills',
      title: about.sections.skills,
      isTimeline: false,
      content: (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {about.skills.map((group) => (
            <div key={group.category} className="space-y-1.5">
              <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                {group.category}
              </h3>
              <p className="text-xs leading-relaxed text-gray-600 dark:text-gray-400">
                {group.items.join(' · ')}
              </p>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: 'hobbies',
      title: about.sections.hobbies,
      isTimeline: false,
      content: <HobbiesSection hobbies={about.hobbies} />,
    },
  ];

  return (
    <div className="space-y-6">
      {sectionItems.map((section, index) => (
        <FadeInSection key={section.id} delay={index * 0.05}>
          <motion.section
            id={section.id}
            className="space-y-1 rounded-xl overflow-visible cursor-default"
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity: hoveredIndex === null || hoveredIndex === index ? 1 : 0.5,
              scale: hoveredIndex === index ? 1.01 : 1,
            }}
            transition={{
              duration: 0.3,
            }}
          >
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-[130px_1fr] gap-1 sm:gap-4 cursor-default"
              variants={sectionVariants}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              style={{ transformOrigin: 'center left' }}
            >
              <motion.h2
                className="text-lg font-semibold pt-4 cursor-default"
                variants={titleVariants}
              >
                {section.title}
              </motion.h2>

              {section.isTimeline ? (
                <div className="relative pl-4 pt-4">
                  <div className="absolute left-0 top-0 bottom-0 w-px bg-gray-200 dark:bg-gray-700" />
                  {section.content}
                </div>
              ) : (
                <motion.div
                  className="transition-all py-4 sm:p-4 cursor-default"
                  initial={false}
                  animate={{ y: 0 }}
                >
                  {section.content}
                </motion.div>
              )}
            </motion.div>
          </motion.section>
        </FadeInSection>
      ))}
    </div>
  );
};
