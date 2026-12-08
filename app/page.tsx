import { CodeXml, GraduationCap, Mail, SquareUserRound } from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { originalPosts } from '@/lib/blog';
import { PortraitGallery } from '@/components/portrait-gallery';
import { AffiliationStrip } from '@/components/affiliation-strip';
import { PostPreview } from '@/components/post-preview';
import { ChainSweFigure } from '@/components/chainswe-figure';

const scholar = 'https://scholar.google.com/citations?user=cZu17HsAAAAJ&hl=en';
const github = 'https://github.com/jinzijian';
const email = 'zijianjin0730@gmail.com';

const chainSwePaper = 'https://arxiv.org/abs/2607.02606';
const sweEditPaper = 'https://arxiv.org/abs/2604.26102';
const sweEditCode = 'https://github.com/microsoft/SWE-Edit';

const papers = [
  { name: 'RepoLaunch',
    figure: { image: '/research/repolaunch.webp', alt: 'The preparation, build, and management stages in RepoLaunch', url: 'https://arxiv.org/html/2603.05026v4#S1.F1', credit: 'Kenan Li et al.', license: 'CC BY 4.0' },
    title: 'Automating Build & Test Pipeline of Code Repositories on Any Language and Any Platform', href: 'https://arxiv.org/abs/2603.05026', venue: 'NeurIPS 2026', category: 'Build & test' },
  { name: 'The Last Human-Written Paper',
    figure: { image: '/research/ara.webp', alt: 'A branching research process and its linear published account', url: 'https://arxiv.org/html/2604.24658v3#S1.F2', credit: 'Jiachen Liu et al.', license: 'CC0' },
    title: 'Agent-Native Research Artifacts', href: 'https://arxiv.org/abs/2604.24658', venue: 'NeurIPS 2026', category: 'Research artifacts' },
  { name: 'ChainSWE',
    figure: { image: '/research/chainswe.webp', alt: 'Three ways to evaluate successive bug fixes in ChainSWE', url: 'https://arxiv.org/html/2607.02606v2#S4.F3', credit: 'Qirui Jin et al.', license: 'CC BY 4.0' },
    title: 'Benchmarking Coding Agents on Multi-Bug Software Maintenance', description: 'What happens when a coding agent has to fix the next bug, and the one after that? Evaluating software maintenance as a continuous process.', authors: 'Qirui Jin, Lingching Tung, Kenan Li, et al.', href: chainSwePaper, venue: 'EMNLP 2026', category: 'Evaluation', date: 'Jul 2026' },
  { name: 'SWE-Edit',
    figure: { image: '/research/swe-edit.webp', alt: 'How the SWE-Edit agent delegates to its viewer and editor', url: 'https://arxiv.org/html/2604.26102v2#S1.F1', credit: 'Yikai Zhang et al.', license: 'CC BY 4.0' },
    title: 'Rethinking Code Editing for Efficient SWE-Agent', description: 'Separating code inspection from editing, with an editor trained to choose how to make each change.', authors: 'Yikai Zhang, Jiaxin Pei, Kenan Li, et al.', href: sweEditPaper, code: sweEditCode, venue: 'EMNLP 2026', category: 'Agent systems', date: 'Apr 2026' },
];

const otherPapers = [
  { title: 'ORACLE-SWE: Quantifying the Contribution of Oracle Information Signals on SWE Agents', venue: 'arXiv 2026', url: 'https://arxiv.org/abs/2604.07789' },
  { title: 'Lita: Light Agent Uncovers the Agentic Coding Capabilities of LLMs', venue: 'arXiv 2025', url: 'https://arxiv.org/abs/2509.25873' },
  { title: 'CoCoT: Contrastive Chain-of-Thought Prompting for Large Multimodal Models', venue: 'ICPR 2024', url: 'https://arxiv.org/abs/2401.02582' },
  { title: 'Neuralizing Regular Expressions for Slot Filling', venue: 'EMNLP 2021 · Oral', url: 'https://aclanthology.org/2021.emnlp-main.747/' },
];

const contacts = [
  { label: 'Email', href: `mailto:${email}`, icon: Mail },
  { label: 'GitHub', href: github, icon: CodeXml },
  { label: 'Google Scholar', href: scholar, icon: GraduationCap },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/zijianjin/', icon: SquareUserRound },
];

const positions = [
  { company: 'Meta', role: 'Research Engineer', dates: 'Jan 2026 – present' },
  { company: 'Microsoft', role: 'Research Scientist', dates: 'Sep 2024 – Jan 2026' },
  { company: 'TikTok', role: 'Research Scientist', dates: 'Jul 2022 – Sep 2024' },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="site-shell">
        <SiteHeader />
        <main id="main" className="homepage">
          <section className="profile" aria-labelledby="profile-name">
            <div className="profile-left">
              <PortraitGallery />
              <ul className="contacts" aria-label="Contact and profiles">
                {contacts.map(({ label, href, icon: Icon }) => (
                  <li key={label}><a href={href}><Icon size={16} aria-hidden="true" />{label}</a></li>
                ))}
              </ul>
            </div>
            <div className="profile-right">
              <header className="identity">
                <h1 id="profile-name">Zijian Jin</h1>
                <p>Research Engineer at <strong>Meta</strong></p>
              </header>
              <div className="biography">
                <p>I go by Alex. I study how coding agents learn from interaction and feedback. My interests include asynchronous reinforcement learning, scalable post-training, and how reliably agents can work through a long sequence of tasks.</p>
                <p>In <a href="#chainswe-results">ChainSWE</a>, we study what happens when an agent has to fix the next bug in the same repository. In <a href={sweEditPaper}>SWE-Edit</a>, we look at how agents inspect code and decide what to edit.</p>
              </div>
              <AffiliationStrip positions={positions} />
            </div>
          </section>

          {originalPosts.length > 0 && (
            <section id="writing" className="section-block" aria-labelledby="writing-title">
              <div className="section-head">
                <h2 id="writing-title">Blog</h2>
                <a href="/blog/">All posts</a>
              </div>
              {originalPosts.slice(0, 3).map(post => <PostPreview key={post.slug} post={post} />)}
            </section>
          )}

          <section id="research" className="section-block" aria-labelledby="research-title">
            <div className="section-head">
              <h2 id="research-title">Selected publications</h2>
              <a href={scholar}>All publications</a>
            </div>
            <div className="publications">
              {papers.map(paper => (
                <article className="publication" key={paper.href}>
                  <a className="paper-figure" href={paper.figure.url} aria-label={`View original figure for ${paper.name}`}>
                    <img src={paper.figure.image} alt={paper.figure.alt} loading="lazy" width={640} height={360} />
                  </a>
                  <div className="publication-copy">
                    <div className="pub-meta"><span>{paper.venue}</span><small>{paper.category}{paper.date && <> · {paper.date}</>}</small></div>
                    <h3><a href={paper.href}>{paper.name}</a></h3>
                    <p className="pub-title">{paper.title}</p>
                    {paper.description && <p className="pub-detail">{paper.description}</p>}
                    {paper.authors && <p className="pub-authors">{paper.authors} · Co-author <strong>Zijian Jin</strong></p>}
                    <div className="resource-links">
                      <a href={paper.href} aria-label={`${paper.name} paper`}>Paper</a>
                      {paper.code && <a href={paper.code} aria-label={`${paper.name} code`}>Code</a>}
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <details className="figure-credits">
              <summary>Figure credits</summary>
              <ul>{papers.map(paper => <li key={paper.href}>
                <a href={paper.figure.url}>{paper.name}</a> · {paper.figure.credit} · <a href={paper.figure.license === 'CC0' ? 'https://creativecommons.org/publicdomain/zero/1.0/' : 'https://creativecommons.org/licenses/by/4.0/'}>{paper.figure.license}</a>
              </li>)}</ul>
            </details>
            <ul className="other-papers" aria-label="Additional publications">
              {otherPapers.map(paper => (
                <li key={paper.url}><span>{paper.venue}</span><a href={paper.url}>{paper.title}</a></li>
              ))}
            </ul>
          </section>

          <section id="projects" className="section-block" aria-labelledby="projects-title">
            <div className="section-head">
              <h2 id="projects-title">Projects</h2>
              <a href={github}>More on GitHub</a>
            </div>
            <div id="chainswe-results"><ChainSweFigure /></div>
            <div className="project-pair">
              <article>
                <h3>RefineJEPA</h3>
                <p>A latent world model that learns when another refinement step is useful, allocating more computation to states that need it.</p>
              </article>
              <article>
                <h3><a href={sweEditCode}>SWE-Edit</a></h3>
                <p>A framework for more efficient code editing. It separates inspecting code from making changes.</p>
                <a className="repo-link" href={sweEditCode}>microsoft/SWE-Edit</a>
              </article>
            </div>
          </section>

          <section id="experience" className="section-block" aria-labelledby="experience-title">
            <div className="section-head"><h2 id="experience-title">Experience</h2></div>
            <ul className="resume-list">
              {positions.map(job => (
                <li key={job.company}><span>{job.dates}</span><div><strong>{job.company}</strong> · {job.role}</div></li>
              ))}
            </ul>
            <h3 className="education-title">Education</h3>
            <ul className="resume-list">
              <li><span>2022</span><div><strong>New York University</strong> · M.S. in Computer Engineering</div></li>
              <li><span>2019</span><div><strong>Xidian University</strong> · B.S. in Electronic Science and Technology</div></li>
            </ul>
          </section>
        </main>
        <footer><a href={`mailto:${email}`}>{email}</a><a href="#main">Back to top</a></footer>
      </div>
    </>
  );
}
