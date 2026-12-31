export interface SubstackPost {
  title: string;
  link: string;
  pubDate: string;
  formattedDate: string;
  excerpt: string;
}

export interface SubstackFeedResult {
  status: 'ok' | 'empty' | 'offline';
  posts: SubstackPost[];
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)));
}

function stripTagsAndCdata(raw: string): string {
  const withoutCdata = raw.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1');
  const withoutHtml = withoutCdata.replace(/<[^>]+>/g, ' ');
  return decodeHtmlEntities(withoutHtml).replace(/\s+/g, ' ').trim();
}

function extractTag(block: string, tag: string): string {
  const regex = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, 'i');
  const match = block.match(regex);
  return match ? match[1] : '';
}

function formatDate(dateStr: string, lang: 'en' | 'es'): string {
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat(lang === 'es' ? 'es-ES' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
  }).format(date);
}

export async function fetchSubstackPosts(
  rssUrl: string,
  lang: 'en' | 'es',
  maxPosts = 4
): Promise<SubstackFeedResult> {
  if (!rssUrl) {
    return { status: 'empty', posts: [] };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 4500);

  try {
    const response = await fetch(rssUrl, {
      signal: controller.signal,
      headers: {
        Accept: 'application/rss+xml, application/xml, text/xml',
        'User-Agent': 'jfontes-portfolio-rss/2.0',
      },
    });

    if (!response.ok) {
      return { status: 'offline', posts: [] };
    }

    const xml = await response.text();
    const itemMatches = xml.match(/<item\b[\s\S]*?<\/item>/gi) ?? [];

    const posts: SubstackPost[] = itemMatches
      .slice(0, maxPosts)
      .map((itemBlock) => {
        const title = stripTagsAndCdata(extractTag(itemBlock, 'title'));
        const link = stripTagsAndCdata(extractTag(itemBlock, 'link'));
        const pubDate = stripTagsAndCdata(extractTag(itemBlock, 'pubDate'));
        const rawDesc =
          extractTag(itemBlock, 'description') ||
          extractTag(itemBlock, 'content:encoded');
        const cleanDesc = stripTagsAndCdata(rawDesc);
        const excerpt =
          cleanDesc.length > 160 ? `${cleanDesc.slice(0, 157).trimEnd()}...` : cleanDesc;

        return {
          title,
          link,
          pubDate,
          formattedDate: formatDate(pubDate, lang),
          excerpt,
        };
      })
      .filter((post) => Boolean(post.title && post.link));

    if (posts.length === 0) {
      return { status: 'empty', posts: [] };
    }

    return { status: 'ok', posts };
  } catch {
    return { status: 'offline', posts: [] };
  } finally {
    clearTimeout(timeout);
  }
}
