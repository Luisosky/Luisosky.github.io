import { motion } from 'framer-motion';
import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

interface PhotoCardProps {
  image: string;
  date: string;
  location: string;
  caption: string;
  isMobile: boolean;
}

const PhotoCard = ({ image, date, location, caption, isMobile }: PhotoCardProps) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const { currentTheme } = useTheme();

  const handleMouseEnter = () => {
    if (!isMobile) {
      setIsFlipped(true);
    }
  };

  const handleMouseLeave = () => {
    if (!isMobile) {
      setIsFlipped(false);
    }
  };

  const handleClick = () => {
    if (isMobile) {
      setIsFlipped((prev) => !prev);
    }
  };

  return (
    <div
      className="relative w-52 h-52 sm:w-56 sm:h-56 cursor-pointer perspective-1000"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
    >
      <motion.div
        className="w-full h-full relative preserve-3d"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{
          duration: 0.6,
          type: 'spring',
          stiffness: 260,
          damping: 20,
        }}
      >
        <div className="absolute w-full h-full backface-hidden">
          <img
            src={image}
            alt={caption}
            className="w-full h-full object-cover rounded-lg shadow-lg border border-gray-200 dark:border-gray-800 transition-all duration-200"
            draggable={false}
          />
        </div>

        <div
          className="absolute w-full h-full backface-hidden rounded-lg p-6 rotate-y-180 flex flex-col justify-center shadow-lg border border-gray-200 dark:border-gray-700"
          style={{ backgroundColor: currentTheme.bg.secondary }}
        >
          <div className="text-center space-y-2.5">
            <p className="text-xs text-gray-500 dark:text-gray-400">{date}</p>
            <p className="font-medium text-gray-900 dark:text-white">{location}</p>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">{caption}</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default PhotoCard;
