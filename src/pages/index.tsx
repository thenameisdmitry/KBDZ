import React, {useEffect, useRef} from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import styles from './index.module.css';

// SELECTED WORK
//
// Four pieces, in the order a hiring team should read them: the current work,
// the AI quality work, the user guides, and the API reference.

const selectedWork = [
  {
    kicker: 'Current work',
    title: 'Permission-Aware Knowledge Base',
    description:
      'A single knowledge base built from scattered documents for a 60-module backend. Each reader, including the AI assistant behind an MCP server, receives only the documentation that their role allows.',
    meta: '7 decisions · access simulator',
    href: '/docs/portfolio/permission-aware-kb',
  },
  {
    kicker: 'AI quality',
    title: 'RAG Evaluation in CI',
    description:
      'An eval suite that runs on every documentation change and blocks a change that removes a fact the AI assistant needs to answer a key question.',
    meta: 'Eval set · retrieval checks · merge gate',
    href: '/docs/portfolio/rag-evaluation',
  },
  {
    kicker: 'Documentation',
    title: 'Knowledge Base of 200+ Guides',
    description:
      'Five guides from the knowledge base that I built and led at Hazeltree, a treasury management platform. The guides explain complex algorithms to the users who rely on their results.',
    meta: 'Fintech · 18 modules in the original',
    href: '/docs/portfolio',
  },
  {
    kicker: 'API documentation',
    title: 'API Reference',
    description:
      'A working mockup of a developer-facing REST API reference. It is based on the API documentation that I wrote and maintained in fintech and contains guides, code samples, and an OpenAPI specification.',
    meta: '30 operations · OpenAPI 3.0',
    href: '/api',
  },
];

const moreLinks = [
  {label: 'How I Work', href: '/docs/portfolio/How-I-Work', note: 'Information architecture, docs-as-code, releases, and quality loop'},
  {label: 'My Expertise', href: '/expertise', note: 'Skills, tools, achievements, and availability'},
  {label: 'Blog', href: '/blog', note: 'Documentation practice, leadership, and AI'},
];

// RECOMMENDATIONS
//
// Written by former colleagues at Hazeltree. Only spelling and grammar were
// corrected; the wording and the claims are theirs. Names are shortened; full
// names and contact details are given on request.

const recommendations = [
  {
    name: 'Maria A.',
    role: 'Product Manager',
    company: 'Hazeltree',
    text: [
      "I was Dmitrii's manager at Hazeltree for six years, where he was the lead technical writer for the Hazeltree platform. I can vouch for him as a great documentation architect, writer, and team lead. Dmitrii took part in planning, roadmapping, and release sprints. The knowledge base and the API portal that he built and maintained were of great use to our clients.",
      'I would describe Dmitrii as an experienced and loyal team member who quickly adapts to new challenges and constantly grows as a specialist.',
    ],
  },
  {
    name: 'Anton G.',
    role: 'Core Developer',
    company: 'Hazeltree',
    text: [
      'Dmitrii is the kind of technical writer that developers always want to talk to and share their knowledge with. We knew that every piece of information would be reflected in the knowledge base, to the benefit of our clients and, therefore, of the company. He treated documentation as code and worked alongside the development team, which gave us the level of documentation transparency that we needed. Dmitrii is also excellent at adopting AI tools, which kept him on the same page as the development departments.',
      'I would recommend hiring him for a lead position, and I am always open to a call to confirm this recommendation in person.',
    ],
  },
  {
    name: 'Rita T.',
    role: 'Head of Support Team',
    company: 'Hazeltree',
    text: [
      'Dmitrii worked as an implementation support engineer before he became a technical writer. He used that experience to build a knowledge base that is very helpful for the users of our platform. The knowledge base drastically reduced the load on the support team: when a client asked how something worked, I could answer with a link to the knowledge base instead of a call.',
      'I would recommend Dmitrii both as a high-level specialist and as a person. The team loved him.',
    ],
  },
];

// DOCUMENT CANVAS - HEADER
//
// Columns of faint bars standing in for lines of documentation: headings,
// paragraphs, lists. Every few seconds one line lights up and fades, the way a
// retrieved passage does. The center is erased so the banner never competes
// with the name sitting on top of it.

interface DocLine {
  x: number;
  y: number;
  w: number;
  h: number;
  alpha: number;
  body: boolean;    // only body lines are eligible for the highlight
  central: boolean; // sits under the title, where the canvas is erased
}

function NetworkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const INK = '131, 131, 131';
    const GLOW = '204, 68, 255';
    const LINE_H = 4;
    const LINE_GAP = 9;
    const BLOCK_GAP = 20;
    const HIGHLIGHT_MS = 1700;

    let lines: DocLine[] = [];
    let edgeIndexes: number[] = [];
    let centerIndexes: number[] = [];
    let litIndex = -1;
    let litStart = 0;
    let nextLit = 0;

    function resize() {
      if (!canvas) return;
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }

    function buildPage() {
      if (!canvas) return;
      const {width, height} = canvas;
      lines = [];

      const gutter = 44;
      const colTarget = 240;
      const cols = Math.max(2, Math.round((width + gutter) / (colTarget + gutter)));
      const colW = (width - gutter * (cols - 1)) / cols;

      for (let c = 0; c < cols; c += 1) {
        const x0 = c * (colW + gutter);
        let y = 16 + Math.random() * 14;

        while (y < height - LINE_H) {
          const roll = Math.random();

          if (roll < 0.22) {
            // Heading: shorter, heavier, brighter than body text.
            lines.push({
              x: x0,
              y,
              w: colW * (0.38 + Math.random() * 0.3),
              h: LINE_H + 1.5,
              alpha: 0.27,
              body: false,
              central: false,
            });
            y += LINE_H + 1.5 + LINE_GAP + 5;
          } else if (roll < 0.42) {
            // List: indented, with a marker dot.
            const items = 2 + Math.floor(Math.random() * 3);
            for (let i = 0; i < items && y < height - LINE_H; i += 1) {
              lines.push({x: x0, y, w: 3, h: 3, alpha: 0.2, body: false, central: false});
              lines.push({
                x: x0 + 12,
                y,
                w: colW * (0.45 + Math.random() * 0.4) - 12,
                h: LINE_H,
                alpha: 0.12,
                body: true,
                central: false,
              });
              y += LINE_H + LINE_GAP;
            }
            y += BLOCK_GAP - LINE_GAP;
          } else {
            // Paragraph: full-width lines, the last one short.
            const rows = 2 + Math.floor(Math.random() * 4);
            for (let i = 0; i < rows && y < height - LINE_H; i += 1) {
              const last = i === rows - 1;
              lines.push({
                x: x0,
                y,
                w: colW * (last ? 0.35 + Math.random() * 0.35 : 0.82 + Math.random() * 0.18),
                h: LINE_H,
                alpha: 0.12,
                body: true,
                central: false,
              });
              y += LINE_H + LINE_GAP;
            }
            y += BLOCK_GAP - LINE_GAP;
          }
        }
      }

      // Mark the lines that fall inside the erased area behind the title.
      const cx = width / 2;
      const cy = height / 2;
      const erased = Math.max(width, height) * 0.46 * 0.5;
      lines.forEach((l) => {
        l.central = Math.hypot(l.x + l.w / 2 - cx, l.y + l.h / 2 - cy) < erased;
      });

      edgeIndexes = lines.map((l, i) => (l.body && !l.central ? i : -1)).filter((i) => i >= 0);
      centerIndexes = lines.map((l, i) => (l.body && l.central ? i : -1)).filter((i) => i >= 0);
      litIndex = -1;
      nextLit = 0;
    }

    function draw(time: number) {
      if (!canvas || !ctx) return;
      const {width, height} = canvas;
      ctx.clearRect(0, 0, width, height);

      if (!reduced) {
        if (litIndex === -1 && time > nextLit && (edgeIndexes.length || centerIndexes.length)) {
          const center = centerIndexes.length > 0 && Math.random() < 0.15;
          const pool = center || !edgeIndexes.length ? centerIndexes : edgeIndexes;
          litIndex = pool[Math.floor(Math.random() * pool.length)];
          litStart = time;
        }
        if (litIndex !== -1 && time - litStart > HIGHLIGHT_MS) {
          litIndex = -1;
          nextLit = time + 1500 + Math.random() * 1500;
        }
      }

      // Ease the highlight in and out so nothing blinks.
      let litAlpha = 0;
      if (litIndex !== -1) {
        const t = (time - litStart) / HIGHLIGHT_MS;
        litAlpha = Math.sin(Math.PI * Math.min(1, Math.max(0, t)));
      }

      lines.forEach((l, i) => {
        if (i === litIndex && litAlpha > 0) return;
        ctx.fillStyle = `rgba(${INK}, ${l.alpha})`;
        ctx.fillRect(l.x, l.y, l.w, l.h);
      });

      // Clear a soft area behind the title so the text stays the loudest thing.
      const g = ctx.createRadialGradient(
        width / 2, height / 2, 0,
        width / 2, height / 2, Math.max(width, height) * 0.46,
      );
      g.addColorStop(0, 'rgba(0,0,0,0.92)');
      g.addColorStop(0.55, 'rgba(0,0,0,0.77)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'source-over';

      // Drawn last so a highlight under the title is not erased with the rest.
      if (litIndex !== -1 && litAlpha > 0) {
        const l = lines[litIndex];
        const dim = l.central ? 0.55 : 1;
        ctx.fillStyle = `rgba(${GLOW}, ${0.07 * litAlpha * dim})`;
        ctx.fillRect(l.x - 5, l.y - 4, l.w + 10, l.h + 8);
        ctx.fillStyle = `rgba(${GLOW}, ${(0.18 + 0.5 * litAlpha) * dim})`;
        ctx.fillRect(l.x, l.y, l.w, l.h);
      }

      animRef.current = requestAnimationFrame(draw);
    }

    resize();
    buildPage();

    if (reduced) {
      draw(0);
      cancelAnimationFrame(animRef.current);
      animRef.current = 0;
    } else {
      animRef.current = requestAnimationFrame(draw);
    }

    const resizeObserver = new ResizeObserver(() => {
      resize();
      buildPage();
      if (reduced) draw(0);
    });
    resizeObserver.observe(canvas);

    // The banner scrolls away quickly; stop drawing once it is out of view.
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        if (reduced) return;
        if (entry.isIntersecting) {
          if (!animRef.current) animRef.current = requestAnimationFrame(draw);
        } else {
          cancelAnimationFrame(animRef.current);
          animRef.current = 0;
        }
      },
      {threshold: 0},
    );
    visibilityObserver.observe(canvas);

    return () => {
      cancelAnimationFrame(animRef.current);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={styles.bannerBg}
      aria-hidden="true"
    />
  );
}

// MAIN PAGE

export default function Home(): React.ReactElement {
  const {siteConfig} = useDocusaurusContext();

  return (
    <Layout title="Home" description={siteConfig.tagline}>

      <header className={styles.banner}>
        <NetworkCanvas />
        <div className={styles.bannerInner}>
          <p className={styles.bannerEyebrow}>Knowledge Architect · Lead Technical Writer</p>
          <h1 className={styles.bannerTitle}>Dmitrii Zhukov</h1>
          <p className={styles.bannerTagline}>
            I design knowledge bases for people and AI assistants: a single source of truth,
            access rights based on product roles, and answers verified by automated tests.
          </p>
          <div className={styles.bannerActions}>
            <Link className={styles.bannerButton} to="/docs/portfolio/permission-aware-kb">
              <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true" style={{marginRight: '8px'}}>
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Current Work
            </Link>
            <a
              className={styles.bannerButton}
              href={require('/static/cv/CV Dmitrii Zhukov.pdf').default}
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true" style={{marginRight: '8px'}}>
                <path d="M8 2v8M5 7l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M3 12h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              Download CV
            </a>
          </div>
        </div>
      </header>

      <main className={styles.main}>

        <section aria-labelledby="selected-work">
          <h2 id="selected-work" className={styles.sectionLabel}>Selected work</h2>
          <div className={styles.workGrid}>
            {selectedWork.map((item) => (
              <Link key={item.href} to={item.href} className={styles.workCard}>
                <span className={styles.workKicker}>{item.kicker}</span>
                <span className={styles.workTitle}>{item.title}</span>
                <span className={styles.workDesc}>{item.description}</span>
                <span className={styles.workMeta}>
                  {item.meta}
                  <svg className={styles.workArrow} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </section>

        <div className={styles.grid}>

          <section className={styles.about} aria-labelledby="about">
            <h2 id="about" className={styles.sectionLabel}>About</h2>
            <p className={styles.aboutText}>
              <b>Knowledge architect and technical writing lead</b> with ten years of experience
              in fintech, asset management, and B2B SaaS. I build documentation as a system that
              includes the information architecture, the access model, the publishing pipeline,
              and the checks that confirm the documentation answers correctly.
            </p>
            <p className={styles.aboutText}>
              Currently, I lead the documentation for the backend of a 60-module configuration
              platform. I collected scattered documents into a single knowledge base, connected
              its access rights to the backend roles, and am now connecting it to AI assistants
              through MCP.
            </p>
            <p className={styles.aboutText}>
              Before that, I worked at <b>Hazeltree</b>, a treasury management platform, for
              nine years (from 2016 to 2025). I built its knowledge base of 200+ guides across 18
              modules, hired and led the technical writing team, and delivered documentation for more than
              60 product releases.
            </p>
            <p className={styles.aboutText}>
              Documentation now has a second reader: the AI assistant that answers from it. If
              the retrieval system cannot find a fact, the customer does not receive it.
              Therefore, I treat retrieval quality as a writing task first and an engineering
              task second.
            </p>
          </section>

          <section className={styles.side}>
            <h2 className={styles.sectionLabel}>Contacts</h2>
            <div className={styles.contactRow}>
              <ul className={styles.contactList}>
                <li>
                  <a href="https://www.linkedin.com/in/dmitrii-zhukov-71b94222b/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                </li>
                <li>
                  <a href="https://github.com/thenameisdmitry/" target="_blank" rel="noopener noreferrer">GitHub</a>
                </li>
                <li>
                  Email: <a href="mailto:storiesbydz@gmail.com">storiesbydz@gmail.com</a>
                </li>
                <li>
                  Mobile: <a href="tel:+447442896202">+447442896202</a>
                </li>
                <li>
                  Telegram: <a href="https://t.me/moneywrapping" target="_blank" rel="noopener noreferrer">@moneywrapping</a>
                </li>
                <li>Based in Belgrade, Serbia (CET)</li>
                <li>Remote, hybrid, or on-site. Open to relocation.</li>
              </ul>

              <img
                src={require('/static/img/Ava.png').default}
                alt="Dmitrii Zhukov"
                className={styles.avatar}
              />
            </div>

            <h2 className={styles.sectionLabel}>Also in the portfolio</h2>
            <ul className={styles.moreList}>
              {moreLinks.map((l) => (
                <li key={l.href}>
                  <Link to={l.href} className={styles.moreLink}>{l.label}</Link>
                  <span className={styles.moreNote}>{l.note}</span>
                </li>
              ))}
            </ul>
          </section>

        </div>

        <section className={styles.recommendations} aria-labelledby="recommendations">
          <h2 id="recommendations" className={styles.sectionLabel}>Recommendations</h2>
          <div className={styles.quoteGrid}>
            {recommendations.map((r) => (
              <figure key={r.name} className={styles.quote}>
                <blockquote className={styles.quoteText}>
                  {r.text.map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                </blockquote>
                <figcaption className={styles.quoteAuthor} data-md-text={`${r.name}, ${r.role}, ${r.company}`}>
                  <span className={styles.quoteName}>{r.name}</span>
                  <span className={styles.quoteRole}>{r.role}, {r.company}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className={styles.quoteNote}>
            The full names and contact details of the recommenders are available on request.
          </p>
        </section>
      </main>

    </Layout>
  );
}
