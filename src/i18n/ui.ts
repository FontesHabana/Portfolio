export const defaultLang = 'en' as const;
export type Lang = keyof typeof ui;

export const ui = {
  en: {
    metaTitle: 'jfontes@log — Javier Fontes Basabe',
    metaDescription:
      'Javier Fontes Basabe — Computer Science & AI student (Neapolis University Pafos, JetBrains Full Scholarship) and Software Developer. Terminal portfolio, projects, Substack writing, and tech outreach.',
    // Top bar & chrome
    navHome: '~/',
    navWhoami: 'whoami',
    navProjects: 'projects/',
    navWriting: 'substack/',
    navSocials: 'socials.conf',
    navStack: 'stack.json',
    navExperience: 'experience.log',
    navEducation: 'education.md',
    navContact: 'contact.sh',
    navShell: 'shell',
    replay: 'replay',
    skip: 'skip',
    online: 'online',
    darkLabel: 'dark',
    darkSwitchAria: 'Dark mode (light mode attracts bugs)',
    navAria: 'Directory navigation',
    filterAria: 'Filter projects',
    lightBugToast: 'no, light attracts bugs.',
    bannerComment: '# jfontes@log · v2.0 — paphos, cyprus',
    // Whoami / neofetch
    role: 'CS & AI Student · Software Developer',
    locationValue: 'Paphos, Cyprus (orig. Havana, Cuba)',
    universityValue: 'Neapolis University Pafos · B.S. CS & AI (JetBrains Full Scholarship)',
    languagesValue: 'Spanish (Native) · English (Advanced) · French (B2)',
    statusValue: 'Available for freelance & engineering opportunities',
    bioParagraph1:
      "I'm Javier Fontes, a Computer Science & AI student on a JetBrains Foundation Full Scholarship at Neapolis University Pafos. I enjoy building clean, reliable systems—from C archivers and microprocessors to statistical engines and web platforms.",
    bioParagraph2:
      "With roots in competitive mathematics and formal logic, I bridge algorithmic rigor with practical software engineering, while sharing what I learn through writing and tech outreach.",
    ctaProjects: 'explore projects',
    ctaContact: 'say hello',
    ctaSubstack: 'read substack',
    // Projects section
    projectsComment: '# selected works, systems & technical experiments',
    filterAll: '--all',
    filterFeatured: '--featured',
    featuredBadge: 'featured',
    openProject: 'open README',
    openProjectShort: 'open',
    showMoreProjects: 'show more projects',
    showLessProjects: 'show fewer projects',
    liveDemo: 'live',
    sourceCode: 'github',
    projectsShown: 'shown',
    // Substack section
    writingComment: '# essays, notes & software dispatches on substack',
    substackSubscribe: 'subscribe on substack',
    substackReadMore: 'read post',
    substackEmptyTitle: '0 posts fetched — first dispatch compiling...',
    substackEmptyBody:
      'I am starting to write long-form articles on software engineering, computer science, and the ideas behind what I build. Subscribe to get notified when the first issue drops.',
    substackOfflineNote: 'RSS feed unreachable at build time — visit Substack directly for live posts.',
    // Socials section
    socialsComment: '# tech outreach, build logs & channels',
    visit: 'open',
    // Stack section
    stackComment: '# languages, frameworks, tools & cs fundamentals',
    stackLanguages: 'languages',
    stackFrameworks: 'frameworks',
    stackTools: 'tools',
    stackFundamentals: 'cs_fundamentals',
    // Experience & Education
    experienceComment: '# work & teaching history',
    educationComment: '# academic foundation & honors',
    // Contact
    contactComment: '# ready to build something authentic?',
    contactPitch:
      'Currently available for freelance projects, research collaborations, and software engineering opportunities.',
    copyEmail: 'copy email',
    copiedEmail: 'copied!',
    sendEmail: 'mailto:javier',
    // Interactive shell
    shellHint: 'type "help" to explore commands, or press Tab to autocomplete.',
    shellPlaceholder: 'try: help, ls, open huffmanproject, socials, substack, theme, lang es',
    // Project Detail
    backToHome: 'cd ..',
    projectStack: 'stack',
    projectLinks: 'links',
    projectOverview: 'overview',
    projectGallery: 'gallery',
    projectGalleryHint: 'click any capture to inspect fullscreen',
    nextProject: 'next',
    prevProject: 'prev',
    closeLightbox: 'close',
    // Footer
    footerRights: 'All rights reserved.',
    footerBuilt: 'Built with Astro + Tailwind · zero bloat',
  },
  es: {
    metaTitle: 'jfontes@log — Javier Fontes Basabe',
    metaDescription:
      'Javier Fontes Basabe — Estudiante de Ciencias de la Computación e IA (Neapolis University Pafos, Beca Completa JetBrains) y Desarrollador de Software. Portfolio en terminal, proyectos, Substack y divulgación.',
    // Top bar & chrome
    navHome: '~/',
    navWhoami: 'whoami',
    navProjects: 'projects/',
    navWriting: 'substack/',
    navSocials: 'socials.conf',
    navStack: 'stack.json',
    navExperience: 'experience.log',
    navEducation: 'education.md',
    navContact: 'contact.sh',
    navShell: 'shell',
    replay: 'replay',
    skip: 'skip',
    online: 'online',
    darkLabel: 'dark',
    darkSwitchAria: 'Modo oscuro (el modo claro atrae bugs)',
    navAria: 'Navegación de directorio',
    filterAria: 'Filtrar proyectos',
    lightBugToast: 'no, light attracts bugs.',
    bannerComment: '# jfontes@log · v2.0 — pafos, chipre',
    // Whoami / neofetch
    role: 'Estudiante de CS e IA · Desarrollador de Software',
    locationValue: 'Pafos, Chipre (orig. La Habana, Cuba)',
    universityValue: 'Neapolis University Pafos · Grado en CS e IA (Beca Completa JetBrains)',
    languagesValue: 'Español (Nativo) · Inglés (Avanzado) · Francés (B2)',
    statusValue: 'Disponible para proyectos freelance y oportunidades de ingeniería',
    bioParagraph1:
      'Soy Javier Fontes, estudiante de Ciencias de la Computación e Inteligencia Artificial con Beca Completa de la Fundación JetBrains en Neapolis University Pafos. Disfruto construir sistemas claros y sólidos: desde compresores en C y microprocesadores hasta motores estadísticos y plataformas web.',
    bioParagraph2:
      'Con base en matemáticas competitivas y lógica formal, combino rigor algorítmico con ingeniería de software práctica, mientras comparto lo que aprendo escribiendo y divulgando tecnología.',
    ctaProjects: 'ver proyectos',
    ctaContact: 'hablemos',
    ctaSubstack: 'leer substack',
    // Projects section
    projectsComment: '# trabajos destacados, sistemas y experimentos técnicos',
    filterAll: '--all',
    filterFeatured: '--featured',
    featuredBadge: 'destacado',
    openProject: 'abrir README',
    openProjectShort: 'abrir',
    showMoreProjects: 'ver más proyectos',
    showLessProjects: 'ver menos proyectos',
    liveDemo: 'deploy',
    sourceCode: 'github',
    projectsShown: 'mostrados',
    // Substack section
    writingComment: '# artículos, notas y bitácoras en substack',
    substackSubscribe: 'suscribirse en substack',
    substackReadMore: 'leer artículo',
    substackEmptyTitle: '0 artículos en el feed — compilando la primera entrega...',
    substackEmptyBody:
      'Estoy empezando a escribir artículos a fondo sobre ingeniería de software, ciencias de la computación y las ideas detrás de lo que construyo. Suscríbete para recibir el primer número.',
    substackOfflineNote: 'No se pudo consultar el feed RSS al compilar — visita Substack directamente.',
    // Socials section
    socialsComment: '# divulgación técnica, bitácoras y canales',
    visit: 'abrir',
    // Stack section
    stackComment: '# lenguajes, frameworks, herramientas y fundamentos de CS',
    stackLanguages: 'languages',
    stackFrameworks: 'frameworks',
    stackTools: 'tools',
    stackFundamentals: 'cs_fundamentals',
    // Experience & Education
    experienceComment: '# experiencia laboral y docente',
    educationComment: '# formación académica y reconocimientos',
    // Contact
    contactComment: '# ¿listo para construir algo auténtico?',
    contactPitch:
      'Actualmente disponible para proyectos freelance, colaboraciones de investigación y oportunidades de ingeniería de software.',
    copyEmail: 'copiar email',
    copiedEmail: '¡copiado!',
    sendEmail: 'mailto:javier',
    // Interactive shell
    shellHint: 'escribe "help" para explorar comandos o pulsa Tab para autocompletar.',
    shellPlaceholder: 'prueba: help, ls, open huffmanproject, socials, substack, theme, lang en',
    // Project Detail
    backToHome: 'cd ..',
    projectStack: 'stack',
    projectLinks: 'enlaces',
    projectOverview: 'resumen',
    projectGallery: 'galería',
    projectGalleryHint: 'haz clic en cualquier captura para verla en pantalla completa',
    nextProject: 'siguiente',
    prevProject: 'anterior',
    closeLightbox: 'cerrar',
    // Footer
    footerRights: 'Todos los derechos reservados.',
    footerBuilt: 'Hecho con Astro + Tailwind · ligero y directo',
  },
} as const;
