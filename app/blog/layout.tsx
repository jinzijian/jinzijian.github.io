import { SiteHeader } from '@/components/site-header';

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <div className="site-shell blog-shell">
      <SiteHeader blog />
      <main id="main">{children}</main>
      <footer>
        <a href="mailto:zijianjin0730@gmail.com">zijianjin0730@gmail.com</a>
        <a href="/">Back to home</a>
      </footer>
    </div>
  </>;
}
