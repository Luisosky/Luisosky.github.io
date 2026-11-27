import type { Language } from '../context/LanguageContext';
import photo1 from '../assets/images/photo-1.svg';
import photo2 from '../assets/images/photo-2.svg';
import photo3 from '../assets/images/photo-3.svg';
import photo4 from '../assets/images/photo-4.svg';

/**
 * Placeholder cards for the About gallery.
 * To swap in your own photos later, add your .jpg/.png/.webp files into
 * `src/assets/images/`, import them above, and replace the `image` references below.
 */
export interface PhotoItem {
  image: string;
  date: Record<Language, string>;
  location: Record<Language, string>;
  caption: Record<Language, string>;
  style: string;
}

export const photos: PhotoItem[] = [
  {
    image: photo1,
    date: { es: 'Origen', en: 'Hometown' },
    location: { es: 'Armenia, Quindío', en: 'Armenia, Quindío' },
    caption: {
      es: 'Ingeniería de Sistemas y Computación · Uniquindío',
      en: 'Computer & Systems Engineering · Uniquindío',
    },
    style: 'sm:top-4 sm:left-[-8%] top-2 left-2 rotate-[-6deg] z-10',
  },
  {
    image: photo2,
    date: { es: '2025 – 2026', en: '2025 – 2026' },
    location: { es: 'Full-Stack & IA', en: 'Full-Stack & AI' },
    caption: {
      es: 'Plataformas SaaS, RAG y automatización',
      en: 'SaaS platforms, RAG & automation',
    },
    style: 'sm:top-12 sm:left-[16%] top-8 right-2 rotate-[4deg] z-20',
  },
  {
    image: photo3,
    date: { es: 'Tiempo libre', en: 'Downtime' },
    location: { es: 'Videojuegos', en: 'Gaming' },
    caption: {
      es: 'Shooters tácticos y FPS competitivos',
      en: 'Tactical shooters & competitive FPS',
    },
    style: 'sm:left-[44%] top-8 right-8 rotate-[-3deg] z-30',
  },
  {
    image: photo4,
    date: { es: 'Próximamente', en: 'Coming soon' },
    location: { es: 'Espacio para foto', en: 'Photo slot' },
    caption: {
      es: 'Reemplaza estas tarjetas con tus fotos personales',
      en: 'Swap these cards with your personal photos',
    },
    style: 'top-[10%] left-[68%] rotate-[5deg] z-40',
  },
];
