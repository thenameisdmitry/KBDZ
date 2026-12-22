import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './blog.module.css';

// ─── Post data ────────────────────────────────────────────────────────────────
// Update this array manually when you add a new post.
// href must match: /articles/YOUR_SLUG

const POSTS = [
  {
    slug: 'three-pillars-of-doc',
    href: '/articles/three-pillars-of-doc',
    image: '/img/blog/three-pillars-of-doc.png',
    title: 'Integrity, Actionability, and Beauty: Three Principles of Good Documentation',
    excerpt:
      'Customers often judge the maturity of a product by the quality of its documentation. This article describes the three principles that good documentation is based on: integrity, actionability, and beauty.',
    tags: ['Technical Writing', 'Product Thinking'],
    date: 'June 5, 2026',
    readTime: '4 min read',
  },
  {
    slug: 'ai-and-tech-writing',
    href: '/articles/ai-and-tech-writing',
    image: '/img/blog/ai-and-tech-writing.png',
    title: 'AI and Technical Writing: Competence, Caution, and Control',
    excerpt:
      'AI tools speed up documentation work, and they also bring new risks. This article describes the three principles that I follow when I build AI into a documentation workflow: competence, caution, and control.',
    tags: ['AI', 'Automation', 'Technical Writing'],
    date: 'June 4, 2026',
    readTime: '3 min read',
  },
  {
    slug: 'how-to-lead-tech-writers',
    href: '/articles/how-to-lead-tech-writers',
    image: '/img/blog/how-to-lead-tech-writers.png',
    title: 'Leading a Technical Writing Team: Process, Trust, and Quality',
    excerpt:
      'When I was promoted to Team Lead, I had to combine management with my own writing work. This article describes how I built a documentation process based on trust and reviews, and how I rebuilt the team after the company relocated to the United Kingdom.',
    tags: ['Leadership', 'Knowledge Management'],
    date: 'June 3, 2026',
    readTime: '2 min read',
  },
];

// ─── Tag pill ─────────────────────────────────────────────────────────────────
function TagPill({ label }: { label: string }) {
  return (
    <span className={styles.tag}>{label}</span>
  );
}

// ─── Post card ────────────────────────────────────────────────────────────────
function PostCard({ post }: { post: typeof POSTS[0] }) {
  return (
    <article className={styles.card}>
      <div className={styles.cardMeta}>

      {/* IMG IN THE CARD*/}  
      {post.image && (
        <Link to={post.href}>
          <img src={useBaseUrl(post.image)} alt="" className={styles.cardImage} />
        </Link>
      )}
        <div className={styles.cardTags}>
          {post.tags.map(t => <TagPill key={t} label={t} />)}
        </div>
        <span className={styles.cardDate}>{post.date} · {post.readTime}</span>
      </div>

      <Link to={post.href} className={styles.cardTitleLink}>
        <h2 className={styles.cardTitle}>{post.title}</h2>
      </Link>

      <p className={styles.cardExcerpt}>{post.excerpt}</p>

      <div className={styles.cardFooter}>
        <div className={styles.cardAuthor}>
          <img
            src="https://avatars.githubusercontent.com/u/101871433?v=4"
            alt="Dmitrii Zhukov"
            className={styles.cardAvatar}
          />
          <span className={styles.cardAuthorName}>Dmitrii Zhukov</span>
        </div>
        <Link to={post.href} className={styles.cardReadMore}>
          Read more <span className={styles.cardArrow}>→</span>
        </Link>
      </div>
    </article>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function BlogPage() {
  return (
    <Layout
      title="Dmitrii Blog"
      description="Thoughts on technical writing, knowledge management, API documentation, and AI-powered workflows."
    >
      {/* ── Banner ── */}
      <header className={styles.banner}>
        <div className={styles.bannerGrid} aria-hidden="true" />
        <div className={styles.bannerInner}>
          <p className={styles.bannerEyebrow}>Blog</p>
          <h1 className={styles.bannerTitle}>Stories by DZ</h1>
          <p className={styles.bannerSubtitle}>
            Thoughts on technical writing, knowledge management, API documentation,
            developer experience, leadership, and AI-powered documentation workflows.
          </p>
        </div>
      </header>

      {/* ── Post list ── */}
      <main className={styles.main}>
        <div className={styles.list}>
          {POSTS.map(post => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </main>
    </Layout>
  );
}
