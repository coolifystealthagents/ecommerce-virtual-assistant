import { OperatingNotes } from "../OperatingNotes";
import { confirmedOfferings, ConfirmedOffering } from '../confirmed-offerings';
import { ownerHandoffs } from '../owner-handoffs';
import { handoffExamples } from "./handoff-examples";
import './role-guide.css';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ServicePhoto } from '@/components/ServicePhoto';
import { detailedServiceBySlug, serviceContent } from '@/lib/service-content';
import { site } from '@/lib/site';

export function generateStaticParams() { return [...serviceContent.map(({ slug }) => slug), ...Object.keys(confirmedOfferings)].map((slug) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const offering = confirmedOfferings[slug];
  if (offering) return { title: offering.title, description: offering.deliverable, alternates: { canonical: `/services/${slug}` }, openGraph: { images: [{ url: offering.photo, alt: offering.alt }] } };
  const service = detailedServiceBySlug(slug);
  return service ? { title: service.name, description: service.short, alternates: { canonical: `/services/${slug}` }, openGraph: { images: [service.hero] } } : {};
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const offering = confirmedOfferings[slug];
  if (offering) return <ConfirmedOffering offering={offering} />;
  const service = detailedServiceBySlug(slug);
  if (!service) notFound();
  const handoff = ownerHandoffs[slug];
  const related = serviceContent.filter((item) => item.slug !== service.slug).slice(0, 3);
  const schema = { '@context': 'https://schema.org', '@type': 'Service', name: service.name, description: service.short, provider: { '@type': 'Organization', name: site.name, url: `https://${site.domain}` }, areaServed: 'Worldwide', url: `https://${site.domain}/services/${service.slug}` };

  const example = handoffExamples[service.slug];
  return <div className="role-guide">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <div className="rg-top">
      <header className="rg-wrap rg-intro">
        <div className="service-layout-title" data-service-masthead="image-first">
          <p className="rg-cap">Ecommerce operations</p>
          <h1>{service.name}</h1></div><div className="rg-copy">
          <p>{service.short}</p>
          <div className="rg-actions"><Link id={`cta-services-${service.slug}-bookcall`} className="rg-action" href="/contact-us">Discuss store support ↗</Link><Link className="rg-text-link" href="/services">Compare services</Link></div>
        </div>
        <figure className="rg-preview">
          <div className={`rg-photo photo-media service-detail-photo service-photo-${service.slug}`}><ServicePhoto src={service.hero} alt={service.heroAlt} sizes="(max-width: 900px) 100vw, 48vw" priority /></div>
          <figcaption><small>In the store queue</small><strong>{service.scenarios[0].title}</strong></figcaption>
        </figure>
      </header>
      <dl className="rg-wrap rg-facts">
        <div><dt>Best fit</dt><dd>Store operations teams</dd></div>
        <div><dt>Starting input</dt><dd>{service.inputs[0]}</dd></div>
        <div><dt>First output</dt><dd>{service.deliverables[0]}</dd></div>
        <div><dt>Review owner</dt><dd>Store owner</dd></div>
      </dl>
    </div>
    <nav aria-label="Service sections" className="rg-menu"><div className="rg-wrap">
      <a href="#overview">Overview</a><a href="#scope">Scope</a><a href="#workflow">Workflow</a><a href="#controls">Controls</a>{handoff && <a href="#owner-handoff">Owner handoff</a>}{example && <a href="#example">Example handoff</a>}<a href="#working-example">Worked example</a><a href="#faq">Questions</a><a href="#related">Related</a>
    </div></nav>
    <section id="overview" className="rg-wrap rg-band rg-lead">
      <div className="rg-head"><p className="rg-cap">Role fit</p><h2>Where the store needs support</h2></div><div><p><strong>{service.audience}</strong></p>{service.problem.map(item => <p key={item}>{item}</p>)}</div>
    </section>
    <section id="scope" className="rg-wrap rg-band ">
      <div className="rg-head"><p className="rg-cap">Store operations</p><h2>What the work includes</h2></div><div className="rg-panels">
        <article className="rg-panel"><h3>What your team provides</h3><ul className="rg-list">{service.inputs.map(item => <li key={item}>{item}</li>)}</ul></article>
        <article className="rg-panel"><h3>Who the role supports</h3><p>{service.audience}</p></article>
        <article className="rg-panel"><h3>What your team receives</h3><ul className="rg-list">{service.deliverables.map(item => <li key={item}>{item}</li>)}</ul></article>
      </div>
    </section>
    <section id="workflow" className="rg-band rg-dark ">
      <div className="rg-wrap"><div className="rg-head"><p className="rg-cap">Store workflow</p><h2>From store queue to handoff</h2></div><ol className="rg-steps">{service.workflow.map(step => <li key={step}>{step}</li>)}</ol><Link className="rg-text-link" id={`cta-services-${service.slug}-workflow`} href="/contact-us">Map your first workflow ↗</Link></div>
    </section>
    <section id="controls" className="rg-wrap rg-band ">
      <div className="rg-head"><p className="rg-cap">Quality controls</p><h2>How the work is checked</h2></div><div className="rg-two"><article><h3>Before handoff</h3><ul className="rg-list">{service.qualityControls.map(item => <li key={item}>{item}</li>)}</ul></article><article><h3>What remains with your team</h3><ul className="rg-list">{service.boundaries.map(item => <li key={item}>{item}</li>)}</ul></article></div>
    </section>
    <section id="scenarios" className="rg-wrap rg-band ">
      <div className="rg-head"><p className="rg-cap">Operating scenarios</p><h2>In the store queue</h2></div><div className="rg-cases">{service.scenarios.map(item => <article className="rg-case" key={item.title}><h3>{item.title}</h3><p>{item.body}</p></article>)}</div>
    </section>
    {example && <>
      <section id="example" className="rg-wrap rg-band">
        <div className="rg-head">
          <p className="rg-cap">Example handoff</p>
          <h2>{example.title}</h2>
        </div>
        <div className="rg-panels">
          <article className="rg-panel"><h3>What comes in</h3><p>{example.request}</p></article>
          <article className="rg-panel"><h3>What the assistant does</h3><p>{example.action}</p></article>
          <article className="rg-panel"><h3>What your team receives</h3><p>{example.handoff}</p></article>
        </div>
      </section>
      <section className="rg-wrap rg-band rg-lead">
        <div className="rg-head"><p className="rg-cap">Ongoing work</p><h2>Keeping the queue current</h2></div>
        <div className="rg-two">
          <div><h3>During each shift</h3><p>{example.routine}</p></div>
          <div><h3>At the team review</h3><p>{example.review}</p></div>
        </div>
      </section>
    </>}
    {handoff && <section id="owner-handoff" className="rg-wrap rg-band rg-lead">
      <div className="rg-head"><h2>{handoff[0]}</h2></div><p>{handoff[1]}</p>
    </section>}
    <OperatingNotes slug={slug} className="rg-wrap rg-band" />
    <section id="faq" className="rg-wrap rg-band rg-lead">
      <div className="rg-head"><p className="rg-cap">Frequently asked questions</p><h2>Before you get started</h2></div><div className="rg-questions">{service.faqs.map(item => <details key={item.q}><summary>{item.q}</summary><p>{item.a}</p></details>)}</div>
    </section>
    <section id="related" className="rg-wrap rg-band ">
      <div className="rg-head"><p className="rg-cap">Related services</p><h2>Adjacent services</h2></div><div className="rg-related">{related.map(item => <Link key={item.slug} href={`/services/${item.slug}`}><img src={item.hero} alt="" loading="lazy" /><strong>{item.name} ↗</strong><span>{item.short}</span></Link>)}</div>
    </section>
<section className="rg-end"><div className="rg-wrap"><h2>Which store workflow comes first?</h2><Link className="rg-action" id={`cta-services-${service.slug}-consultation`} href="/contact-us">Book a free consultation ↗</Link></div></section>
  </div>;
}
