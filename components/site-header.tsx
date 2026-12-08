export function SiteHeader({ blog = false }: { blog?: boolean }) {
  return (
    <header className="site-header">
      <a className="wordmark" href={blog ? '/' : '#main'}>Zijian Jin</a>
      <nav aria-label="Main navigation">
        <a href="/blog/" aria-current={blog ? 'true' : undefined}>Blog</a>
        <a href="/#research">Research</a>
        <a href="/#projects">Projects</a>
        <a href="/#experience">Experience</a>
      </nav>
    </header>
  );
}
