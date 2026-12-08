import { CodeXml, GraduationCap, Mail, SquareUserRound } from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { originalPosts } from '@/lib/blog';
import { PortraitGallery } from '@/components/portrait-gallery';
import { AffiliationStrip } from '@/components/affiliation-strip';
import { PostPreview } from '@/components/post-preview';
import { ChainSweFigure } from '@/components/chainswe-figure';
import { MotionPreview } from '@/components/motion-preview';

const scholar = 'https://scholar.google.com/citations?user=cZu17HsAAAAJ&hl=en';
const github = 'https://github.com/jinzijian';
const email = 'zijianjin0730@gmail.com';

const chainSwePaper = 'https://arxiv.org/abs/2607.02606';
const sweEditPaper = 'https://arxiv.org/abs/2604.26102';
const sweEditCode = 'https://github.com/microsoft/SWE-Edit';

const papers = [
  {
    name: 'RepoLaunch', clip: 'repolaunch', venue: 'NeurIPS 2026', category: 'Build & test',
    title: 'Automating Build and Management of Code Repositories across Languages and Platforms',
    href: 'https://arxiv.org/abs/2603.05026',
    caption: 'From repository dependencies to individual test outcomes.',
    figure: { url: 'https://arxiv.org/html/2603.05026v4#S1.F1', credit: 'Kenan Li et al.', license: 'CC BY 4.0' },
  },
  {
    name: 'The Last Human-Written Paper', clip: 'ara', venue: 'NeurIPS 2026', category: 'Research artifacts',
    title: 'Agent-Native Research Artifacts', href: 'https://arxiv.org/abs/2604.24658',
    caption: 'An exploration graph preserves a rejected branch and links a supported claim to evidence.',
    figure: { url: 'https://arxiv.org/html/2604.24658v3#S1.F2', credit: 'Jiachen Liu et al.', license: 'CC0' },
  },
  {
    name: 'ChainSWE', clip: 'chainswe', venue: 'EMNLP 2026', category: 'Evaluation', date: 'Jul 2026',
    title: 'Benchmarking Coding Agents on Multi-Bug Software Maintenance', href: chainSwePaper,
    dataUrl: 'https://arxiv.org/html/2607.02606v2#S5.T3',
    caption: 'With their own prior fixes, models resolve 57.1%, 39.3%, then 27.7% of bugs in the baseline setting.',
    description: 'What happens when a coding agent has to fix the next bug, and the one after that? Evaluating software maintenance as a continuous process.',
    authors: 'Qirui Jin, Lingching Tung, Kenan Li, et al.',
    figure: { url: 'https://arxiv.org/html/2607.02606v2#S4.F3', credit: 'Qirui Jin et al.', license: 'CC BY 4.0' },
  },
  {
    name: 'SWE-Edit', clip: 'swe-edit', venue: 'EMNLP 2026', category: 'Agent systems', date: 'Apr 2026',
    title: 'Rethinking Code Editing for Efficient SWE-Agent', href: sweEditPaper, code: sweEditCode,
    caption: 'The Viewer returns relevant code. The main agent passes its edit plan to the Editor.',
    description: 'Separating code inspection from editing, with an editor trained to choose how to make each change.',
    authors: 'Yikai Zhang, Jiaxin Pei, Kenan Li, et al.',
    figure: { url: 'https://arxiv.org/html/2604.26102v2#S1.F1', credit: 'Yikai Zhang et al.', license: 'CC BY 4.0' },
  },
  {
    name: 'ORACLE-SWE', clip: 'oracle-swe', venue: 'arXiv 2026', category: 'Coding agents',
    title: 'Quantifying the Contribution of Critical Information Signals on SWE Agents',
    href: 'https://arxiv.org/abs/2604.07789',
    dataUrl: 'https://arxiv.org/html/2604.07789v4#A8.T6',
    caption: 'An oracle reproduction test raises reported bug-fix success from 23.2% to 67.3%.',
  },
  {
    name: 'Lita', clip: 'lita', venue: 'arXiv 2025', category: 'Coding agents',
    title: 'Light Agent Uncovers the Agentic Coding Capabilities of LLMs',
    href: 'https://arxiv.org/abs/2509.25873',
    caption: 'A model chooses an environment tool and uses the result to decide its next action.',
  },
  {
    name: 'CoCoT', clip: 'cocot', venue: 'ICPR 2024', category: 'Multimodal reasoning',
    title: 'Contrastive Chain-of-Thought Prompting for Large Multimodal Models with Multiple Image Inputs',
    href: 'https://arxiv.org/abs/2401.02582',
    caption: 'A paired-image example shows how shared and differing details guide an answer.',
  },
  {
    name: 'Neuralizing Regular Expressions for Slot Filling', clip: 'slot-filling', venue: 'EMNLP 2021 · Oral',
    href: 'https://aclanthology.org/2021.emnlp-main.747/',
    caption: 'A rule-derived tagger reads an example utterance in both directions to label its slots.',
  },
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
                  <MotionPreview clip={paper.clip} title={paper.name} caption={paper.caption} />
                  <div className="publication-copy">
                    <div className="pub-meta">
                      <span>{paper.venue}</span>
                      {paper.category && <small>{paper.category}{paper.date && <> · {paper.date}</>}</small>}
                    </div>
                    <h3><a href={paper.href}>{paper.name}</a></h3>
                    {paper.title && <p className="pub-title">{paper.title}</p>}
                    {paper.description && <p className="pub-detail">{paper.description}</p>}
                    {paper.authors && <p className="pub-authors">{paper.authors} · Co-author <strong>Zijian Jin</strong></p>}
                    <div className="resource-links">
                      <a href={paper.href} aria-label={`${paper.name} paper`}>Paper</a>
                      {paper.dataUrl && <a href={paper.dataUrl} aria-label={`Source data for ${paper.name}`}>Source data</a>}
                      {paper.figure && <a href={paper.figure.url} aria-label={`Original figure for ${paper.name}`}>Original figure</a>}
                      {paper.clip === 'chainswe' && <a href="#chainswe-results">Explore results</a>}
                      {paper.code && <a href={paper.code} aria-label={`${paper.name} code`}>Code</a>}
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <details className="figure-credits">
              <summary>Original figure credits</summary>
              <ul>{papers.map(paper => paper.figure && <li key={paper.href}>
                <a href={paper.figure.url}>{paper.name}</a> · {paper.figure.credit} · <a href={paper.figure.license === 'CC0' ? 'https://creativecommons.org/publicdomain/zero/1.0/' : 'https://creativecommons.org/licenses/by/4.0/'}>{paper.figure.license}</a>
              </li>)}</ul>
            </details>
          </section>

          <section id="projects" className="section-block" aria-labelledby="projects-title">
            <div className="section-head">
              <h2 id="projects-title">Projects</h2>
              <a href={github}>More on GitHub</a>
            </div>
            <div id="chainswe-results"><ChainSweFigure /></div>
            <div className="project-pair">
              <article>
                <MotionPreview clip="refinejepa" title="RefineJEPA" caption="Two example states stop after different numbers of refinement steps." />
                <h3>RefineJEPA</h3>
                <p>A latent world model that learns when another refinement step is useful, allocating more computation to states that need it.</p>
              </article>
              <article>
                <MotionPreview clip="swe-edit-project" title="SWE-Edit worked example" caption="A worked example follows a one-line change from inspection to patch." />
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
