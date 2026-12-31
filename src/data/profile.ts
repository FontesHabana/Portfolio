export interface SocialLink {
  id: 'linkedin' | 'github' | 'instagram' | 'substack';
  name: string;
  handle: string;
  url: string;
  role: {
    en: string;
    es: string;
  };
  tag: {
    en: string;
    es: string;
  };
}

export const profile = {
  name: 'Javier Fontes Basabe',
  shortName: 'Javier Fontes',
  email: 'javierfontbas@gmail.com',
  avatar: '/assets/yo.webp',
  favicon: '/assets/firma.webp',
  /** Optional path to a PDF inside /public (e.g. '/cv.pdf'). Set to null to hide the CV link. */
  cvUrl: null as string | null,

  terminal: {
    user: 'jfontes',
    host: 'log',
    location: 'paphos',
    timezone: 'Asia/Nicosia',
    version: 'v2.0',
  },

  substack: {
    name: 'fonteslog',
    handle: '@fonteslog',
    url: 'https://fonteslog.substack.com',
    rssUrl: 'https://fonteslog.substack.com/feed',
    maxPosts: 4,
  },

  socials: [
    {
      id: 'instagram',
      name: 'Instagram',
      handle: '@fontes.log',
      url: 'https://www.instagram.com/fontes.log/',
      role: {
        en: 'Tech & CS outreach, dev logs and short-form ideas',
        es: 'Divulgación de tecnología, CS y bitácoras en formato corto',
      },
      tag: { en: 'outreach', es: 'divulgación' },
    },
    {
      id: 'substack',
      name: 'Substack',
      handle: 'fonteslog.substack.com',
      url: 'https://fonteslog.substack.com',
      role: {
        en: 'Long-form essays on software, algorithms & engineering',
        es: 'Artículos a fondo sobre software, algoritmos e ingeniería',
      },
      tag: { en: 'writing', es: 'escritura' },
    },
    {
      id: 'github',
      name: 'GitHub',
      handle: '@FontesHabana',
      url: 'https://github.com/FontesHabana',
      role: {
        en: 'Open-source repositories, compilers, tools & experiments',
        es: 'Repositorios open-source, compiladores, herramientas y experimentos',
      },
      tag: { en: 'code', es: 'código' },
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      handle: '/in/javier-fontes-basabe',
      url: 'https://www.linkedin.com/in/javier-fontes-basabe',
      role: {
        en: 'Professional profile, career updates & collaborations',
        es: 'Perfil profesional, trayectoria y colaboraciones',
      },
      tag: { en: 'network', es: 'profesional' },
    },
  ] satisfies SocialLink[],

  stack: {
    languages: ['C', 'C++', 'Python', 'C#', 'SQL', 'JavaScript', 'TypeScript', 'HTML', 'CSS'],
    frameworks: ['Flask', 'Astro', 'React', 'TailwindCSS', 'Streamlit', 'Godot'],
    tools: ['Linux', 'Git', 'GitHub', 'Docker', 'Logisim'],
    fundamentals: [
      'Numerical Methods (ODEs)',
      'Advanced Data Structures',
      'Mathematical Logic',
      'Parallel Computing',
      'Agent Simulation',
      'Linear Algebra',
    ],
  },
} as const;
