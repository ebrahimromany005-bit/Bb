import { useParams, Link } from 'wouter';
import { useLang } from '@/lib/i18n';
import { getArticleBySlug, articles, type Article } from '@/data/articles';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, Clock, BookOpen, ChevronRight, UserCheck } from 'lucide-react';

function formatInline(text: string): string {
  // Escape HTML special characters first to prevent XSS
  const escaped = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // Links are stashed as placeholders so they are never processed twice
  const stash: string[] = [];
  const keep = (html: string) => {
    stash.push(html);
    return `\u0000${stash.length - 1}\u0000`;
  };

  const buildLink = (rawUrl: string, label: string, bare: boolean) => {
    // Old-style internal paths are mapped to this site's /blog/ route
    const url = rawUrl
      .replace(/^\/(?:ar|en)\/articles\//, '/blog/')
      .replace(/^\/articles\//, '/blog/')
      .replace(/"/g, '&quot;');
    const isExternal = url.startsWith('http://') || url.startsWith('https://');
    const isSafeUrl = url.startsWith('/') || isExternal;
    if (!isSafeUrl) return label;
    const extraAttrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
    const breakClass = bare ? ' break-all' : '';
    return `<a href="${url}" class="text-primary underline underline-offset-4 hover:opacity-80${breakClass}"${extraAttrs}>${label}</a>`;
  };

  // Markdown links [label](url) - allow only http(s) or relative paths
  const withMdLinks = escaped.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, url) =>
    keep(buildLink(url, label, false))
  );

  // Bare URLs such as https://example.com/page become clickable links
  const withAutoLinks = withMdLinks.replace(/https?:\/\/[^\s<>"*\u0000]+/g, (match) => {
    const parts = match.match(/^(.*?)([.,;:!?\u060C\u061B)\]]*)$/);
    const core = parts ? parts[1] : match;
    const trailing = parts ? parts[2] : '';
    return keep(buildLink(core, core, true)) + trailing;
  });

  const restored = withAutoLinks.replace(/\u0000(\d+)\u0000/g, (_, n) => stash[Number(n)]);

  // Bold **text**
  return restored.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}

function renderContent(content: string) {
  const lines = content.split('\n');
  const elements: React.ReactNode[] = [];
  let key = 0;
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Markdown table block
    if (trimmed.startsWith('|') && i + 1 < lines.length && lines[i + 1].trim().match(/^\|?[\s:-]+\|/)) {
      const parseRow = (row: string) =>
        row
          .trim()
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((cell) => cell.trim());

      const headers = parseRow(trimmed);
      i += 2; // Skip header and separator row
      const rows: string[][] = [];

      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(parseRow(lines[i]));
        i++;
      }

      elements.push(
        <div key={key++} className="my-6 overflow-x-auto rounded-lg border">
          <table className="w-full text-sm border-collapse">
            <thead className="bg-muted/60">
              <tr>
                {headers.map((h, idx) => (
                  <th
                    key={idx}
                    className="px-4 py-2.5 text-start font-bold border-b"
                    dangerouslySetInnerHTML={{ __html: formatInline(h) }}
                  />
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((cells, rIdx) => (
                <tr key={rIdx} className="border-b last:border-0">
                  {cells.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className="px-4 py-2.5 text-foreground/90"
                      dangerouslySetInnerHTML={{ __html: formatInline(cell) }}
                    />
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    // Markdown image ![alt](src)
    const imgMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/);
    if (imgMatch) {
      const [, alt, src] = imgMatch;
      if (src.startsWith('/') || src.startsWith('https://') || src.startsWith('http://')) {
        elements.push(
          <figure key={key++} className="my-6">
            <img
              src={src}
              alt={alt}
              loading="lazy"
              className="w-full rounded-xl border object-cover max-h-[420px]"
            />
            {alt && (
              <figcaption className="text-xs text-muted-foreground text-center mt-2">
                {alt}
              </figcaption>
            )}
          </figure>
        );
      }
      i++;
      continue;
    }

    if (trimmed.startsWith('## ')) {
      elements.push(
        <h2
          key={key++}
          className="text-2xl font-extrabold mt-8 mb-4 text-foreground"
          dangerouslySetInnerHTML={{ __html: formatInline(trimmed.slice(3)) }}
        />
      );
    } else if (trimmed.startsWith('### ')) {
      elements.push(
        <h3
          key={key++}
          className="text-lg font-bold mt-6 mb-2 text-foreground"
          dangerouslySetInnerHTML={{ __html: formatInline(trimmed.slice(4)) }}
        />
      );
    } else if (trimmed.startsWith('**') && trimmed.endsWith('**') && trimmed.length > 4) {
      elements.push(
        <p
          key={key++}
          className="font-bold my-3 text-foreground"
          dangerouslySetInnerHTML={{ __html: formatInline(trimmed.slice(2, -2)) }}
        />
      );
    } else if (trimmed.startsWith('- ')) {
      elements.push(
        <li
          key={key++}
          className="flex gap-2 my-1.5 text-sm md:text-base text-foreground/90 list-none"
        >
          <ChevronRight className="h-4 w-4 text-primary shrink-0 mt-1" />
          <span className="min-w-0 break-words" dangerouslySetInnerHTML={{ __html: formatInline(trimmed.slice(2)) }} />
        </li>
      );
    } else if (trimmed === '---') {
      elements.push(<hr key={key++} className="my-6 border-border" />);
    } else {
      elements.push(
        <p
          key={key++}
          className="text-sm md:text-base text-foreground/90 leading-relaxed my-3 break-words"
          dangerouslySetInnerHTML={{ __html: formatInline(trimmed) }}
        />
      );
    }

    i++;
  }

  return elements;
}

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const { lang } = useLang();
  const activeLang: 'ar' | 'en' = lang === 'en' ? 'en' : 'ar';
  const isAr = activeLang === 'ar';

  const article: Article | undefined = slug ? getArticleBySlug(slug) : undefined;
  const Arrow = isAr ? ArrowLeft : ArrowRight;

  if (!article) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">
          {isAr ? 'المقال غير موجود' : 'Article not found'}
        </h1>
        <Link href="/blog">
          <Button>{isAr ? 'العودة للمقالات' : 'Back to Articles'}</Button>
        </Link>
      </div>
    );
  }

  const tr = article.translations[activeLang] || article.translations[article.defaultLang];
  const related = articles
    .filter((a) => a.category === article.category && a.id !== article.id)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Link href="/blog">
          <Button variant="ghost" size="sm" className="gap-1 mb-6 text-muted-foreground hover:text-foreground">
            <Arrow className="h-4 w-4" />
            {isAr ? 'كل المقالات' : 'All Articles'}
          </Button>
        </Link>

        <article dir={tr.dir} className="bg-background border rounded-2xl shadow-sm p-6 md:p-10 mb-8">
          {article.coverImage && (
            <img
              src={article.coverImage}
              alt={tr.coverImageAlt || tr.title}
              className="w-full h-56 md:h-72 object-cover rounded-xl mb-6 border"
            />
          )}

          <div className="flex items-center gap-2 mb-4 flex-wrap">
            <Badge className="bg-primary/10 text-primary border-0">{tr.region}</Badge>
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              {article.readTime} {isAr ? 'دقيقة قراءة' : 'min read'}
            </span>
            <span className="text-xs text-muted-foreground">
              {new Date(article.publishedAt).toLocaleDateString(isAr ? 'ar-EG' : 'en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </span>
          </div>

          <h1 className="text-2xl md:text-3xl font-extrabold leading-snug mb-4">
            {tr.title}
          </h1>

          <p className="text-base text-muted-foreground leading-relaxed mb-8 pb-6 border-b">
            {tr.summary}
          </p>

          <div className="prose-like break-words overflow-hidden">{renderContent(tr.content)}</div>

          {tr.tags.length > 0 && (
            <div className="mt-8 pt-6 border-t flex flex-wrap gap-2">
              {tr.tags.map((t) => (
                <Badge key={t} variant="outline" className="text-xs">
                  {t}
                </Badge>
              ))}
            </div>
          )}

          {article.author && (
            <div className="mt-8 pt-6 border-t bg-muted/40 rounded-xl p-4 flex items-start gap-3">
              <UserCheck className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-bold text-foreground">
                  {article.author.name[activeLang]}
                </p>
                <p className="text-muted-foreground mt-1 leading-relaxed">
                  {article.author.bio[activeLang]}
                </p>
                {article.lastReviewedAt && (
                  <p className="text-xs text-muted-foreground mt-2">
                    {isAr ? 'آخر مراجعة: ' : 'Last reviewed: '}
                    {article.lastReviewedAt}
                  </p>
                )}
              </div>
            </div>
          )}
        </article>

        {related.length > 0 && (
          <section>
            <h2 className="text-xl font-bold mb-4">
              {isAr ? 'مقالات ذات صلة' : 'Related Articles'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {related.map((rel) => {
                const relTr = rel.translations[activeLang] || rel.translations[rel.defaultLang];
                return (
                  <Link key={rel.id} href={`/blog/${rel.slug}`}>
                    <Card className="p-4 hover:border-primary/40 hover:shadow-md transition-all cursor-pointer h-full">
                      <div className="flex items-center gap-1 text-xs text-muted-foreground mb-2">
                        <BookOpen className="h-3 w-3" />
                        {rel.readTime} {isAr ? 'د' : 'min'}
                      </div>
                      <h3 className="text-sm font-bold leading-snug line-clamp-3">
                        {relTr.title}
                      </h3>
                    </Card>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
             }
