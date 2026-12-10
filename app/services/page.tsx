import { ConfirmedDirectory } from './confirmed-offerings';
import './directory.css';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowIcon } from '@/components/Icons';
import { serviceContent } from '@/lib/service-content';

export const metadata: Metadata = { title: 'Ecommerce virtual assistant services', description: 'Explore focused support roles for catalog, orders, returns, marketplaces, customer care, and inventory.', alternates: { canonical: '/services' } };

const commerceGroups = [
  [
    "orders",
    "Order routing",
    [
      "order-management"
    ]
  ],
  [
    "returns",
    "Returns and customer follow-up",
    [
      "returns-support",
      "customer-support"
    ]
  ],
  [
    "stock",
    "Inventory and store records",
    [
      "inventory-admin",
      "product-listing-support",
      "marketplace-support"
    ]
  ]
] as const;

export default function ServicesPage() {
  return <div className="services-index">
    <header className="split-hero">
      <div>
        <p className="eyebrow">Commerce operations services</p>
        <h1>One role. One queue. Clear ownership.</h1>
        <p>Build remote support around the recurring work your store already understands, then define inputs, evidence, decision rights, and review before volume grows.</p>
        <div className="hero-actions"><Link className="button primary" href="/contact-us">Plan a role <ArrowIcon /></Link><a className="quiet-link" href="#service-collection">Explore all services</a></div>
      </div>
      <div className="split-hero-media photo-media services-photo"><Image src="/images/commerce/services-order-operations.webp" alt="Ecommerce operator checking order records beside packages and a laptop" fill preload sizes="(max-width: 900px) 100vw, 48vw" /></div>
    </header>

    <section className="section services-intro">
      <p className="eyebrow">Designed for controlled delegation</p>
      <div><h2>Choose work by queue, not by a vague job title.</h2><p>Each service gives a store operator a practical starting point: a recurring source, an observable output, a review standard, and a named escalation owner. Assistants can prepare, coordinate, document, and follow through while your team retains commercial and policy authority.</p></div>
    </section>

    <section className="section service-examples" aria-labelledby="recurring-work-heading">
      <div className="section-heading"><p className="eyebrow">Service overview</p><h2 id="recurring-work-heading">What recurring work looks like.</h2><p>Use these examples to identify the queue that is already consuming operator time. The full service page explains inputs, controls, deliverables, and boundaries.</p></div>
      <div className="scenario-grid">{serviceContent.map((service) => <article key={service.slug}><p className="service-kicker">{service.name}</p><h3>{service.scenarios[0].title}</h3><p>{service.scenarios[0].body}</p><Link className="text-link" href={`/services/${service.slug}`}>Review this service <ArrowIcon /></Link></article>)}</div>
    </section>
    <section className="selection-guide" aria-label="Track the order to its next owner">
      <h2>Track the order to its next owner</h2>
      <div><h3>Before dispatch</h3><p>A wrong size on the storefront belongs to listing support. A correct listing with a mismatched order belongs to order management.</p></div>
      <div><h3>After delivery</h3><p>Return support tracks the parcel and authorization. Inventory administration updates the variant once your warehouse approves the adjustment.</p></div>
    </section>

    <section id="service-collection" className="section service-collection">
      <div className="section-heading"><p className="eyebrow">Six focused roles</p><h2>Compare the work your team needs to delegate.</h2><p>Choose a service to review its working inputs, operating sequence, evidence, quality controls, and decisions that remain with your organization.</p></div>
      <nav className="commerce-directory-jumps" aria-label="Service categories">
        {commerceGroups.map(([id, name]) => <a key={id} href={`#${id}`}>{name}</a>)}
      </nav>
      {commerceGroups.map(([id, name, slugs]) => <section className="commerce-directory-stage" key={id} id={id} aria-labelledby={`${id}-title`}>
        <h3 id={`${id}-title`}>{name}</h3>
        <div className="service-grid">{serviceContent.filter((service) => slugs.some((slug) => slug === service.slug)).map((service) =>
          <Link className="service-card service-card-visual" href={`/services/${service.slug}`} key={service.slug}>
            <div className={`service-card-media service-photo-${service.slug}`}><Image src={service.hero} alt="" width={900} height={600} sizes="(max-width: 700px) 100vw, 35vw" /></div>
            <h4>{service.name}</h4><p>{service.short}</p><span className="text-link">View workflow and owner handoffs <ArrowIcon /></span>
          </Link>)}</div>
      </section>)}

    </section>

    <ConfirmedDirectory />
    <section className="section scope-guide" aria-labelledby="scope-heading">
      <div className="section-heading"><p className="eyebrow">A controlled first handoff</p><h2 id="scope-heading">Scope the first workflow.</h2><p>A narrow, representative queue makes training and review more useful than a broad list of unrelated tasks.</p></div>
      <div className="operations-board">
        <div><span>1. Queue</span><strong>Name one recurring workflow</strong><p>Choose a queue with a known current owner, enough volume to observe, and a clear reason for delegation.</p></div>
        <div><span>2. Inputs</span><strong>Approve the sources</strong><p>List the systems, records, templates, and policy versions the assistant may use. State which source wins when records conflict.</p></div>
        <div><span>3. Output</span><strong>Define complete work</strong><p>Specify the required fields, evidence, timing, and status that let a reviewer determine whether the work is done.</p></div>
        <div><span>4. Escalation</span><strong>Name the decision owner</strong><p>Document the stop conditions, how quickly exceptions must move, and who makes the decision.</p></div>
        <div><span>5. Review</span><strong>Inspect a bounded batch</strong><p>Sample routine work and exceptions against a short rubric before increasing permissions, volume, or channel coverage.</p></div>
      </div>
    </section>

    <section className="section boundary-band service-decisions">
      <div><p className="eyebrow">Decisions stay accountable</p><h2>Your store team keeps commercial authority.</h2></div>
      <div className="boundary-columns">
        <div><h3>Assistant prepares</h3><ul><li>Approved records and routine updates</li><li>Complete context for exceptions</li><li>Follow-up queues and status evidence</li><li>Template-based customer communication</li></ul></div>
        <div><h3>Store team decides</h3><ul><li>Price changes and promotional terms</li><li>Refund approvals and policy exceptions</li><li>Inventory commitments and write-offs</li><li>Payment, compliance, safety, and formal appeals</li></ul></div>
      </div>
    </section>

    <section className="closing services-closing"><p className="eyebrow">Start with the queue you can review</p><h2>Turn recurring work into a focused, controlled role.</h2><p>Bring the workflow, current owner, systems, and known exceptions. We will help frame the first practical handoff.</p><Link className="button light" href="/contact-us">Book a free consultation <ArrowIcon /></Link></section>
  </div>;
}
