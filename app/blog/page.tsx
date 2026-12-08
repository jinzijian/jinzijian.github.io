import type { Metadata } from 'next';
import { originalPosts } from '@/lib/blog';
import { PostPreview } from '@/components/post-preview';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Blog — Zijian Jin',
  description: 'Notes on coding agents, reinforcement learning, and research by Zijian Jin.',
  alternates: { canonical: 'https://jinzijian.github.io/blog/' },
};

export default function Blog() {
  return <>
    <section className="blog-heading" aria-labelledby="blog-title">
      <h1 id="blog-title">Blog</h1>
      <p className="blog-intro">On coding agents, reinforcement learning, and research.</p>
    </section>
    <section className="blog-list" aria-label="Blog posts">
      {originalPosts.length ? originalPosts.map(post => <PostPreview key={post.slug} post={post} archive />) : <div className="blog-empty">
        <h2>Notes in progress.</h2>
        <p>The first post is on its way.</p>
        <a href="/#research">Explore my research</a>
      </div>}
    </section>
  </>;
}
