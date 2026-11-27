import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { Portal } from '../utils/Portal';
import type { BadgeColor, ProjectItem } from '../data/content';

const TECH_BADGE_COLORS: Record<BadgeColor, string> = {
  blue: 'bg-blue-500 text-white',
  cyan: 'bg-cyan-500 text-white',
  green: 'bg-green-500 text-white',
  emerald: 'bg-emerald-500 text-white',
  sky: 'bg-sky-500 text-white',
  purple: 'bg-purple-500 text-white',
  neutral: 'bg-neutral-600 text-white',
  indigo: 'bg-indigo-500 text-white',
  violet: 'bg-violet-500 text-white',
  amber: 'bg-amber-500 text-neutral-950',
  red: 'bg-red-500 text-white',
  yellow: 'bg-yellow-500 text-neutral-950',
  orange: 'bg-orange-500 text-white',
  rose: 'bg-rose-500 text-white',
};

interface ProjectProps {
  project: ProjectItem;
}

export const Project = ({ project }: ProjectProps) => {
  const [isHovering, setIsHovering] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const listenerRef = useRef<((e: MouseEvent) => void) | null>(null);

  const showPreview = () => {
    if (!project.previewImage) return;
    setIsHovering(true);
    const onMove = (event: MouseEvent) => {
      setPosition({ x: event.clientX, y: event.clientY });
    };
    listenerRef.current = onMove;
    document.addEventListener('mousemove', onMove);
  };

  const hidePreview = () => {
    setIsHovering(false);
    if (listenerRef.current) {
      document.removeEventListener('mousemove', listenerRef.current);
      listenerRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      if (listenerRef.current) {
        document.removeEventListener('mousemove', listenerRef.current);
      }
    };
  }, []);

  const cardInner = (
    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4">
      <div className="space-y-1">
        <h3 className="font-medium group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors">
          {project.title}
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {project.description}
        </p>
      </div>
      <div className="flex flex-wrap gap-1.5 mt-1 sm:mt-0 sm:justify-end shrink-0">
        {project.tech.map((tech) => (
          <span
            key={tech.name}
            className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${TECH_BADGE_COLORS[tech.color]}`}
          >
            {tech.name}
          </span>
        ))}
      </div>
    </div>
  );

  return (
    <div className="relative overflow-visible">
      {project.link ? (
        <motion.a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="block group py-2"
          whileHover={{ scale: 1.03 }}
          style={{ transformOrigin: 'left' }}
          onMouseEnter={showPreview}
          onMouseLeave={hidePreview}
        >
          {cardInner}
        </motion.a>
      ) : (
        <motion.div
          className="block group py-2"
          whileHover={{ scale: 1.03 }}
          style={{ transformOrigin: 'left' }}
          onMouseEnter={showPreview}
          onMouseLeave={hidePreview}
        >
          {cardInner}
        </motion.div>
      )}

      {isHovering && project.previewImage && (
        <Portal>
          <div
            className="fixed pointer-events-none"
            style={{
              left: position.x,
              top: position.y,
              transform: 'translate(-50%, -120%)',
              width: '200px',
              height: '120px',
              zIndex: 9999,
            }}
          >
            <img
              src={project.previewImage}
              alt={`Preview of ${project.title}`}
              className="w-full h-full object-cover rounded-lg shadow-lg"
              draggable={false}
            />
          </div>
        </Portal>
      )}
    </div>
  );
};
