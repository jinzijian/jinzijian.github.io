import { formatPostDate, languageLabel, translationsFor, type BlogPost } from '@/lib/blog';

export function PostPreview({ post, archive = false }: { post: BlogPost; archive?: boolean }) {
  const href = `/blog/${post.slug}/`;
  const Heading = archive ? 'h2' : 'h3';
  const translations = translationsFor(post);
  return (
    <article className={post.cover ? 'post-preview with-cover' : 'post-preview'}>
      {post.cover && <a href={href} className="preview-art" aria-label={post.title} tabIndex={-1}>
        <img src={post.cover} width={1000} height={667} alt="" loading="lazy" />
      </a>}
      <div className="preview-copy">
        <time dateTime={post.date}>{formatPostDate(post.date)}</time>
        <Heading><a href={href}>{post.title}</a></Heading>
        <p>{post.description}</p>
        {translations.length > 1 && <div className="language-links" aria-label="Available languages">
          {translations.map(item => <a key={item.slug} href={`/blog/${item.slug}/`} hrefLang={item.lang} lang={item.lang}>{languageLabel(item.lang)}</a>)}
        </div>}
      </div>
    </article>
  );
}
