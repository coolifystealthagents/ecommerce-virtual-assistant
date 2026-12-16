import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArticleSidebar } from '@/components/ArticleSidebar';
import { EditorialCard } from '@/components/EditorialCard';
import { MobileToc } from '@/components/MobileToc';
import { blogPosts, blogBySlug } from '@/lib/content';
import { site } from '@/lib/site';
const displayPublishedDate = (value: string) => new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${value}T00:00:00Z`));

const idFor = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const linkPattern = /(\[[^\]]+\]\(https?:\/\/[^)]+\))/g;

function renderInline(text: string): ReactNode[] {
  return text.split(linkPattern).filter(Boolean).map((part, index) => {
    const match = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
    return match ? <a key={`${match[2]}-${index}`} href={match[2]} rel="noopener noreferrer">{match[1]}</a> : part;
  });
}

function ArticleTable({ table }: { table: { headers: string[]; rows: string[][] } }) {
  return <div className="table-wrap"><table>
    <thead><tr>{table.headers.map((header) => <th key={header} scope="col">{renderInline(header)}</th>)}</tr></thead>
    <tbody>{table.rows.map((row, rowIndex) => <tr key={`row-${rowIndex}`}>{row.map((cell, cellIndex) => <td key={`cell-${rowIndex}-${cellIndex}`}>{renderInline(cell)}</td>)}</tr>)}</tbody>
  </table></div>;
}

function ArticleBanner({ eyebrow, heading }: { eyebrow: string; heading: string }) {
  return <aside className="article-banner owner-sheet-banner" data-article-banner data-owner-banner aria-label="Consultation">
    <div className="article-banner-copy">
      <p className="article-banner-eyebrow">{eyebrow}</p>
      <h2>{heading}</h2>
    </div>
    <Link className="owner-sheet-banner-button article-banner-cta" data-banner-cta href="/contact-us">Book a free call</Link>
  </aside>;
}

export function generateStaticParams() { return blogPosts.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const p = blogBySlug(slug); return p ? { title: p.title, description: p.description, alternates: { canonical: `/blog/${p.slug}` }, openGraph: { type: 'article', publishedTime: p.publishedAt, images: p.thumbnail ? [p.thumbnail] : ['/images/commerce/blog-operations-analytics.webp'] } } : {}; }

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const p = blogBySlug(slug); if (!p) notFound();
  const related = blogPosts.filter((item) => item.slug !== p.slug).slice(0, 3);
  const heroImage = p.thumbnail || '/images/commerce/blog-operations-analytics.webp';
  const faqHeading = p.faqHeading || 'Common questions';
  const toc = [
    ...p.sections.map((section) => ({ href: `#${idFor(section.heading)}`, label: section.heading })),
    { href: `#${idFor(faqHeading)}`, label: faqHeading },
    ...(!p.references?.length ? [{ href: '#source', label: 'Source note' }] : [])
  ];
  const schema = { '@context': 'https://schema.org', '@type': 'Article', headline: p.title, description: p.description, datePublished: p.publishedAt, dateModified: p.publishedAt, image: `https://${site.domain}${heroImage}`, author: { '@type': 'Organization', name: `${site.name} Editorial Team` }, publisher: { '@type': 'Organization', name: site.name, logo: { '@type': 'ImageObject', url: `https://${site.domain}/logo.svg` } }, mainEntityOfPage: `https://${site.domain}/blog/${p.slug}` };
  return <div className="article-page">
    <header className="split-hero article-header"><div><p className="eyebrow"><Link href="/blog">Field notes</Link> / {p.category}</p><h1>{p.title}</h1><p>{p.description}</p><p className="meta">{site.name} Editorial Team | Published <time dateTime={p.publishedAt}>{displayPublishedDate(p.publishedAt)}</time> | {p.readTime}</p></div><div className="split-hero-media photo-media"><Image className="article-hero" src={heroImage} alt={`Editorial cover for ${p.title}`} fill preload sizes="(max-width: 900px) 100vw, 40vw" /></div></header>
    <section className="content-wrap article-layout"><MobileToc items={toc} /><article className="prose article-body" data-article-body>
      <ArticleBanner eyebrow="Start with one clear handoff" heading="Turn one store task into a role you can hand off." />
      {p.intro?.length ? <div className="article-intro">{p.intro.map((paragraph, index) => <p key={`intro-${index}`}>{renderInline(paragraph)}</p>)}</div> : null}
      {p.sections.map((section, index) => <div className="article-section-wrap" key={section.heading}>
        <section><h2 id={idFor(section.heading)}>{section.heading}</h2>{section.paragraphs.map((paragraph, paragraphIndex) => <p key={`${section.heading}-${paragraphIndex}`}>{renderInline(paragraph)}</p>)}{section.table ? <ArticleTable table={section.table} /> : null}{section.subsections?.map((sub) => <div className="article-subsection" key={sub.heading}><h3 id={idFor(sub.heading)}>{sub.heading}</h3>{sub.table ? <ArticleTable table={sub.table} /> : null}{sub.paragraphs.map((paragraph, paragraphIndex) => <p key={`${sub.heading}-${paragraphIndex}`}>{renderInline(paragraph)}</p>)}</div>)}</section>
        {index === 2 ? <ArticleBanner eyebrow="A practical next step" heading="Ready to plan your first helper tasks?" /> : null}
      </div>)}
      <section><h2 id={idFor(faqHeading)}>{faqHeading}</h2>{p.faq.map((item) => <div key={item.q}><h3>{item.q}</h3><p>{renderInline(item.a)}</p></div>)}</section>
      <ArticleBanner eyebrow="Keep the handoff simple" heading="Share your task list and get a clear next step." />
      {p.references?.length ? <section id="references" className="article-references"><h2>References</h2><ul>{p.references.map((reference) => <li key={reference.url}><a href={reference.url} rel="noopener noreferrer">{reference.label}</a></li>)}</ul></section> : <section id="source" className="sources"><h2>Source note</h2><p>This guide uses public guidance as a boundary and review reference; it does not report a proprietary performance study or replace professional advice.</p><p><a href={p.source.url} rel="noopener noreferrer">{p.source.label}</a></p></section>}
    </article><ArticleSidebar items={toc} related={related.map((item) => ({ href: `/blog/${item.slug}`, title: item.title }))} /></section>
    <section className="section"><div className="section-heading"><p className="eyebrow">Continue reading</p><h2>Related field notes</h2></div><div className="editorial-grid">{related.map((item) => <EditorialCard key={item.slug} href={`/blog/${item.slug}`} image={item.thumbnail} label={item.category} title={item.title} summary={item.description} action="Read the field note" compact />)}</div></section>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
  </div>;
}
