import type { Language } from '../context/LanguageContext';

export type BadgeColor =
  | 'blue'
  | 'cyan'
  | 'green'
  | 'emerald'
  | 'sky'
  | 'purple'
  | 'neutral'
  | 'indigo'
  | 'violet'
  | 'amber'
  | 'red'
  | 'yellow'
  | 'orange'
  | 'rose';

export interface ProjectItem {
  title: string;
  description: string;
  tech: { name: string; color: BadgeColor }[];
  link?: string;
  previewImage?: string;
}

export interface TimelineItem {
  company: string;
  date: string;
  title: string;
  description: string[];
  stack?: string;
  dotColor: 'blue' | 'green' | 'amber' | 'red';
}

export interface HobbyItem {
  title: string;
  description: string;
  stats: string;
  color: 'rose' | 'blue' | 'green' | 'purple';
  link?: string;
}

export interface MusicCategory {
  title: string;
  tag: string;
  artists: string;
  accent: 'emerald' | 'purple' | 'sky' | 'rose';
}

export interface StackCategory {
  title: string;
  items: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface SiteContent {
  nav: {
    home: string;
    about: string;
    gallery: string;
    contact: string;
  };
  pageTitles: {
    about: string;
    gallery: string;
    contact: string;
  };
  home: {
    greeting: string;
    intro: string;
    aboutCta: string;
    contactCta: string;
    stackTitle: string;
    stackSubtitle: string;
    stackCards: StackCategory[];
    featuredLabel: string;
    featuredProjectTitle: string;
    featuredProjectDesc: string;
    featuredProjectCta: string;
    gamingLabel: string;
    gamingTitle: string;
    gamingDesc: string;
    music: {
      heading: string;
      subheading: string;
      profileCta: string;
      summary: string;
      playlistsHeading: string;
      categories: MusicCategory[];
    };
  };
  about: {
    heading: string;
    subheading: string;
    photoHint: string;
    sections: {
      timeline: string;
      projects: string;
      skills: string;
      hobbies: string;
    };
    moreReposText: string;
    timeline: TimelineItem[];
    projects: ProjectItem[];
    skills: SkillGroup[];
    hobbies: HobbyItem[];
  };
  contact: {
    heading: string;
    subheading: string;
    intro: string;
    spotifyLabel: string;
    spotifySubtitle: string;
    emailSubtitle: string;
    linkedinSubtitle: string;
  };
  gallery: {
    heading: string;
    subheading: string;
    photoCountLabel: string;
    closeLabel: string;
    prevLabel: string;
    nextLabel: string;
    categories: {
      all: string;
      animals: string;
      places: string;
      portraits: string;
      moments: string;
    };
  };
  footer: {
    rights: string;
  };
}

export const PROFILE = {
  name: 'Luis Carlos Calderón',
  fullName: 'Luis Carlos Calderón Calvo',
  location: 'Armenia, Colombia',
  email: 'luisosky0@gmail.com',
  instagramHandle: '@luichosky',
  instagramUrl: 'https://www.instagram.com/luichosky/',
  linkedinUrl: 'https://www.linkedin.com/in/luis-carlos-calder%C3%B3n-calvo-64aa80331/',
  githubHandle: 'Luisosky',
  githubUrl: 'https://github.com/Luisosky',
  spotifyUrl: 'https://open.spotify.com/user/3125lelvtckaeiuckdkww5rx5zmy?si=1e7cc8535b524662',
} as const;

export const SPOTIFY_PLAYLIST_EMBEDS = [
  {
    title: 'Spotify Favorite Playlist 1',
    src: 'https://open.spotify.com/embed/playlist/6XOfE5gCcKOUxLzBpsoNUs?utm_source=generator&si=6fae56a523794a8e',
  },
  {
    title: 'Spotify Favorite Playlist 2',
    src: 'https://open.spotify.com/embed/playlist/6LQQKXr5HLWHkvlR9wdaWg?utm_source=generator&si=2ccf938878354773',
  },
] as const;

export const CONTENT: Record<Language, SiteContent> = {
  es: {
    nav: {
      home: 'Inicio',
      about: 'Sobre mí',
      gallery: 'Galería',
      contact: 'Contacto',
    },
    pageTitles: {
      about: 'Sobre mí',
      gallery: 'Galería',
      contact: 'Contacto',
    },
    home: {
      greeting: 'hola, soy Luis',
      intro:
        `Desarrollador Full-Stack. Formado en Ingeniería de Sistemas y Computación en la Universidad del Quindío.
Construyo productos digitales de principio a fin, combinando arquitecturas sólidas de bases de datos y desarrollo web con servicios en la nube e Inteligencia Artificial.

Fuera del código me gusta la fotografía.`,
      aboutCta: 'Ver experiencia y proyectos',
      contactCta: 'Contacto',
      stackTitle: 'Enfoque & Stack',
      stackSubtitle: 'Tecnologías con las que construyo plataformas SaaS y flujos automatizados.',
      stackCards: [
        {
          title: 'Backend & SaaS',
          items: 'Java 25, Jakarta EE 11, Payara Micro, Node.js, TypeScript, Hono, Python, Rust',
        },
        {
          title: 'Frontend',
          items: 'React, Vite, JavaScript, TypeScript, Tailwind CSS, HTML5, CSS3',
        },
        {
          title: 'IA & Datos',
          items:
            'Gemini, Claude, Ollama (local), LangChain4j, RAG, OpenVINO, YOLO (procesamiento de imagen y video en tiempo real), PostgreSQL, pgvector, Prisma',
        },
        {
          title: 'DevOps & Integraciones',
          items:
            'Docker, Kubernetes, CI/CD, Git, Mapbox GL, OpenRouteService, WhatsApp Business API, Google APIs',
        },
      ],
      featuredLabel: 'Proyecto destacado',
      featuredProjectTitle: 'Chatbot SIG Uniquindío',
      featuredProjectDesc:
        'Asistente conversacional en lenguaje natural para consultar de forma sencilla la información del Sistema Integrado de Gestión.',
      featuredProjectCta: 'Ver en proyectos →',
      gamingLabel: 'La compu',
      gamingTitle: 'Videojuegos & Shooters',
      gamingDesc:
        'Más allá del código disfruto mucho los videojuegos competitivos, especialmente shooters tácticos y FPS',
      music: {
        heading: 'Música',
        subheading: 'Underground',
        profileCta: 'Abrir Spotify',
        summary:
          'Escucho mucho la escena experimental de internet y el trap hispano emergente. Me atraen las producciones experimentales, las voces procesadas, los 808s pesados y ese sonido crudo de producciones independientes de SoundCloud.',
        playlistsHeading: 'Playlists favoritas',
        categories: [
          {
            title: 'Drill & Dark Plugg',
            tag: 'Hip-Hop',
            artists: 'OsamaSon · Pop Smoke · Chief Keef',
            accent: 'emerald',
          },
          {
            title: 'Hyperpop & Digicore',
            tag: 'Glitchcore / Emoplugg',
            artists: 'kurtains · blxty · nicopatty · mental · arid · overtonight',
            accent: 'purple',
          },
          {
            title: 'El nicho hispano',
            tag: 'Underground hispano',
            artists: 'KiddlX · huntr · Loyal · Zell  · 6aru',
            accent: 'sky',
          },
          {
            title: 'Contraste & Alt',
            tag: 'Indie / K-pop / UK Alt',
            artists: 'Mitski · TWICE · Jim Legxacy',
            accent: 'rose',
          },
        ],
      },
    },
    about: {
      heading: 'Sobre mí',
      subheading: 'Un poco de mi recorrido, proyectos e intereses.',
      photoHint: 'Pasa el cursor o toca una tarjeta para voltearla. En escritorio puedes arrastrarlas.',
      sections: {
        timeline: 'Trayectoria',
        projects: 'Proyectos',
        skills: 'Habilidades',
        hobbies: 'Hobbies',
      },
      moreReposText: 'Ver más repositorios en GitHub →',
      timeline: [
        {
          company: 'Ki Bio',
          date: 'Oct 2026 – Actualidad',
          title: 'Software Engineer',
          description: [
            'Desarrollo full-stack en e-commerce (ki.bio) y app móvil de ventas en campo: inventario, promociones, roles y rutas con Mapbox',
          ],
          dotColor: 'blue',
        },
        {
          company: 'Vivexia Agent-Core',
          date: 'Mar 2026 – Ago 2026',
          title: 'Full-Stack Developer',
          description: [
            'Desarrollo de módulos PQRS y hotelería en una plataforma SaaS CRM conversacional con IA',
          ],
          dotColor: 'green',
        },
        {
          company: 'Turismo Aventura Platform',
          date: 'Dic 2025 – Feb 2026',
          title: 'Full-Stack Developer',
          description: [
            'Plataforma interinstitucional de evaluación ISO, monitoreo y reportes para empresas turísticas',
          ],
          dotColor: 'red',
        },
        {
          company: 'Universidad del Quindío',
          date: '',
          title: 'Ingeniería de Sistemas y Computación',
          description: [
            'Formación en ingeniería de software, arquitectura de sistemas y desarrollo full-stack',
          ],
          dotColor: 'amber',
        },
      ],
      projects: [
        {
          title: 'Chatbot SIG Uniquindío',
          description:
            'Chatbot especializado que facilita el acceso a la información del Sistema Integrado de Gestión de la Universidad del Quindío. Permite realizar consultas en lenguaje natural y obtener respuestas de forma sencilla.',
          tech: [
            { name: 'JavaScript', color: 'amber' },
            { name: 'CSS', color: 'blue' },
            { name: 'HTML', color: 'orange' },
          ],
        },
      ],
      skills: [
        {
          category: 'Backend',
          items: ['Node.js', 'Java 25', 'Jakarta EE 11', 'Payara Micro', 'TypeScript', 'Hono'],
        },
        {
          category: 'Frontend',
          items: ['React', 'Vite', 'JavaScript/TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
        },
        {
          category: 'Bases de datos',
          items: ['PostgreSQL', 'Prisma', 'pgvector', 'Supabase'],
        },
        {
          category: 'DevOps & Infraestructura',
          items: [
            'Docker',
            'Docker Compose',
            'Kubernetes',
            'CI/CD Pipelines',
            'Git',
            'CodeRabbit',
            'Vitest',
          ],
        },
        {
          category: 'IA & Automatización',
          items: [
            'Gemini',
            'Claude',
            'Ollama (local)',
            'LangChain4j',
            'RAG',
            'Embeddings',
            'OpenVINO',
            'YOLO (imagen y video en tiempo real)',
          ],
        },
        {
          category: 'Integraciones',
          items: [
            'Mapbox GL',
            'OpenRouteService',
            'WhatsApp Business API',
            'Google APIs',
            'Apache PDFBox',
            'Apache POI',
          ],
        },
      ],
      hobbies: [
        {
          title: 'Videojuegos',
          description: 'Average aimer, sweatplayer de battlebit remastered, cs, bad business y shooters en general.',
          stats: 'FPS & Shooters',
          color: 'rose',
        },
        {
          title: 'Música',
          description:
            'Underground internet, 808s pesados y escena trap hispana. Desde artistas mas mainstream como Mitski y TWICE a Huntr y Kiddix.',
          stats: 'Rage · Digicore · Hyperpop · Trap Hispano',
          color: 'green',
          link: PROFILE.spotifyUrl,
        },
        {
          title: 'IA & Automatización',
          description:
            'Agentes con Gemini, Claude y Ollama local, RAG y visión en tiempo real con OpenVINO y YOLO.',
          stats: 'LLMs & Computer Vision',
          color: 'purple',
        },
        {
          title: 'Desarrollo de Software',
          description: 'Construyendo SaaS multi-tenant y sistemas institucionales de punta a punta.',
          stats: 'Full-Stack',
          color: 'blue',
        },
      ],
    },
    contact: {
      heading: 'Contacto',
      subheading: 'Conectemos.',
      intro: 'Puedes escribirme o encontrarme directamente en cualquiera de estas plataformas.',
      spotifyLabel: 'Spotify',
      spotifySubtitle: 'Perfil musical',
      emailSubtitle: PROFILE.email,
      linkedinSubtitle: 'Luis Carlos Calderón Calvo',
    },
    gallery: {
      heading: 'Galería',
      subheading: 'Animales, paisajes, momentos cotidianos y un par de retratos.',
      photoCountLabel: 'fotos',
      closeLabel: 'Cerrar',
      prevLabel: 'Anterior',
      nextLabel: 'Siguiente',
      categories: {
        all: 'Todas',
        animals: 'Animales',
        places: 'Paisajes',
        portraits: 'Retratos',
        moments: 'Momentos',
      },
    },
    footer: {
      rights: 'Todos los derechos reservados.',
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      gallery: 'Gallery',
      contact: 'Contact',
    },
    pageTitles: {
      about: 'About',
      gallery: 'Gallery',
      contact: 'Contact',
    },
    home: {
      greeting: 'hello, Luis here',
      intro:
        'Full-Stack Developer. I studied Computer and Systems Engineering at Universidad del Quindío, focusing on end-to-end platforms from relational database design to AI integrations and omnichannel workflows. Outside of coding, I enjoy video games—especially shooters.',
      aboutCta: 'Explore experience & projects',
      contactCta: 'Get in touch',
      stackTitle: 'Focus & Stack',
      stackSubtitle: 'Core technologies I use to build multi-tenant SaaS and automated workflows.',
      stackCards: [
        {
          title: 'Backend & SaaS',
          items: 'Java 25, Jakarta EE 11, Payara Micro, Node.js, TypeScript, Hono',
        },
        {
          title: 'Frontend',
          items: 'React, Vite, JavaScript, TypeScript, Tailwind CSS, HTML5, CSS3',
        },
        {
          title: 'AI & Data',
          items:
            'Gemini, Claude, Ollama (local), LangChain4j, RAG, OpenVINO, YOLO (real-time image & video processing), PostgreSQL, pgvector, Prisma',
        },
        {
          title: 'DevOps & Integrations',
          items:
            'Docker, Kubernetes, CI/CD, Git, Mapbox GL, OpenRouteService, WhatsApp Business API, Google APIs',
        },
      ],
      featuredLabel: 'Featured project',
      featuredProjectTitle: 'Chatbot SIG Uniquindío',
      featuredProjectDesc:
        "Natural language chatbot built to make Universidad del Quindío's Integrated Management System (SIG) information easy to query.",
      featuredProjectCta: 'View in projects →',
      gamingLabel: 'Off the keyboard',
      gamingTitle: 'Gaming & Shooters',
      gamingDesc:
        'Beyond programming, I enjoy competitive video games—especially tactical shooters and fast-paced FPS titles.',
      music: {
        heading: 'Music',
        subheading: 'Underground internet · Rage · Digicore · AR/ES Scene',
        profileCta: 'Open Spotify',
        summary:
          'Drawn to internet-native, experimental sounds: heavy 808s, processed vocals, dark atmospheres, and a deep Argentine & Spanish underground scene.',
        playlistsHeading: 'Favorite Playlists',
        categories: [
          {
            title: 'Rage & Dark Plugg',
            tag: 'Core rotation',
            artists: 'OsamaSon · Pop Smoke · Chief Keef · mental · funeral',
            accent: 'emerald',
          },
          {
            title: 'Hyperpop & Digicore',
            tag: 'Glitchcore / Emoplugg',
            artists: 'kurtains · blxty · nicopatty · Rojuu',
            accent: 'purple',
          },
          {
            title: 'AR / ES Underground',
            tag: 'Hispanic scene',
            artists: 'KiddlX · huntr · Perswave · Hepa · yyatel · Felz · 6aru',
            accent: 'sky',
          },
          {
            title: 'Alt & Contrast',
            tag: 'Indie / K-pop / UK Alt',
            artists: 'Mitski · TWICE · Jim Legxacy',
            accent: 'rose',
          },
        ],
      },
    },
    about: {
      heading: 'About',
      subheading: 'Who I am, what I build, and what I enjoy.',
      photoHint: 'Hover or tap a card to flip it. On desktop, feel free to drag them around.',
      sections: {
        timeline: 'Timeline',
        projects: 'Projects',
        skills: 'Skills',
        hobbies: 'Hobbies',
      },
      moreReposText: 'More repositories on GitHub →',
      timeline: [
        {
          company: 'Ki Bio',
          date: 'Oct 2026 – Present',
          title: 'Software Engineer',
          description: [
            'Full-stack development across e-commerce (ki.bio) and field-sales mobile app: inventory, promotions, RBAC, and Mapbox routing',
          ],
          dotColor: 'blue',
        },
        {
          company: 'Vivexia Agent-Core',
          date: 'Mar 2026 – Aug 2026',
          title: 'Full-Stack Developer',
          description: [
            'Built PQRS support and hotel PMS modules in an AI-powered multi-tenant CRM SaaS',
          ],
          dotColor: 'green',
        },
        {
          company: 'Turismo Aventura Platform',
          date: 'Dec 2025 – Feb 2026',
          title: 'Full-Stack Developer',
          description: [
            'Developed an inter-institutional ISO evaluation, monitoring, and reporting platform',
          ],
          dotColor: 'red',
        },
        {
          company: 'Universidad del Quindío',
          date: 'Armenia, Colombia',
          title: 'Computer and Systems Engineering',
          description: [
            'Focused on software engineering, systems architecture, and full-stack development',
          ],
          dotColor: 'amber',
        },
      ],
      projects: [
        {
          title: 'Chatbot SIG Uniquindío',
          description:
            "Specialized chatbot that streamlines access to information from Universidad del Quindío's Integrated Management System (SIG), enabling natural language queries and clear answers.",
          tech: [
            { name: 'JavaScript', color: 'amber' },
            { name: 'CSS', color: 'blue' },
            { name: 'HTML', color: 'orange' },
          ],
        },
      ],
      skills: [
        {
          category: 'Backend',
          items: ['Node.js', 'Java 25', 'Jakarta EE 11', 'Payara Micro', 'TypeScript', 'Hono'],
        },
        {
          category: 'Frontend',
          items: ['React', 'Vite', 'JavaScript/TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
        },
        {
          category: 'Databases',
          items: ['PostgreSQL', 'Prisma', 'pgvector'],
        },
        {
          category: 'DevOps & Infrastructure',
          items: [
            'Docker',
            'Docker Compose',
            'Kubernetes',
            'CI/CD Pipelines',
            'Git',
            'CodeRabbit',
            'Vitest',
          ],
        },
        {
          category: 'AI & Automation',
          items: [
            'Gemini',
            'Claude',
            'Ollama (local)',
            'LangChain4j',
            'RAG',
            'Embeddings',
            'OpenVINO',
            'YOLO (real-time image & video)',
          ],
        },
        {
          category: 'Integrations',
          items: [
            'Mapbox GL',
            'OpenRouteService',
            'WhatsApp Business API',
            'Google APIs',
            'Apache PDFBox',
            'Apache POI',
          ],
        },
      ],
      hobbies: [
        {
          title: 'Video Games',
          description: 'My favorite way to unwind, especially competitive shooters.',
          stats: 'FPS & Shooters',
          color: 'rose',
        },
        {
          title: 'Music',
          description:
            'Internet-native underground, heavy 808s & AR/ES scene — from OsamaSon & kurtains to Rojuu, Mitski & TWICE.',
          stats: 'Rage · Digicore · Hyperpop · AR Trap',
          color: 'green',
          link: PROFILE.spotifyUrl,
        },
        {
          title: 'AI & Automation',
          description:
            'Agents with Gemini, Claude & local Ollama, RAG, and real-time vision using OpenVINO & YOLO.',
          stats: 'LLMs & Computer Vision',
          color: 'purple',
        },
        {
          title: 'Building Software',
          description: 'Architecting multi-tenant SaaS platforms and institutional systems end to end.',
          stats: 'Full-Stack',
          color: 'blue',
        },
      ],
    },
    contact: {
      heading: 'Contact',
      subheading: "Let's connect.",
      intro: 'Reach out directly through any of these platforms.',
      spotifyLabel: 'Spotify',
      spotifySubtitle: 'Music profile',
      emailSubtitle: PROFILE.email,
      linkedinSubtitle: 'Luis Carlos Calderón Calvo',
    },
    gallery: {
      heading: 'Gallery',
      subheading: 'Animals, landscapes, everyday moments, and a couple of portraits.',
      photoCountLabel: 'photos',
      closeLabel: 'Close',
      prevLabel: 'Previous',
      nextLabel: 'Next',
      categories: {
        all: 'All',
        animals: 'Animals',
        places: 'Landscapes',
        portraits: 'Portraits',
        moments: 'Moments',
      },
    },
    footer: {
      rights: 'All rights reserved.',
    },
  },
};
