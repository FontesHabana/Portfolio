import { ui, defaultLang, type Lang } from './ui';

export function getLangFromUrl(url: URL): Lang {
  const [, firstSegment] = url.pathname.split('/');
  if (firstSegment in ui) return firstSegment as Lang;
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: keyof (typeof ui)[typeof defaultLang]) {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

export function getLocalizedPath(path: string, lang: Lang): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  if (lang === defaultLang) return cleanPath;
  return cleanPath === '/' ? `/${lang}` : `/${lang}${cleanPath}`;
}

export function getAlternateLangUrl(pathname: string, currentLang: Lang): string {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  if (currentLang === 'en') {
    return normalized === '/' ? '/es' : `/es${normalized}`;
  }
  const stripped = normalized.replace(/^\/es(?=\/|$)/, '') || '/';
  return stripped;
}
