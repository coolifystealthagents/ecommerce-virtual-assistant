import { WorkflowExample } from './WorkflowExample';
import Image from 'next/image';
import Link from 'next/link';
import { site } from '@/lib/site';
import { blogPosts } from '@/lib/content';
import { serviceContent } from '@/lib/service-content';
import { ArrowIcon, CheckIcon } from './Icons';
import { EditorialCard } from './EditorialCard';

const CTA = ({ id, children, light = false }: { id: string; children: React.ReactNode; light?: boolean }) => <Link id={id} className={`button ${light ? 'light' : 'primary'}`} href="/contact-us">{children} <ArrowIcon /></Link>;

const servicePhotos: Record<string, { src: string; photoAlt: string }> = {
  'product-listing-support': { src: '/images/services/photos/product-listing.jpg', photoAlt: 'Ecommerce specialist updating product listings from approved visual references' },
  'order-management': { src: '/images/services/photos/order-management.jpg', photoAlt: 'Operations specialist reviewing an order exception by scanning a package label' },
  'returns-support': { src: '/images/services/photos/returns-support.jpg', photoAlt: 'Store operations specialist processing a customer return at a packing table' },
  'marketplace-support': { src: '/images/services/photos/marketplace-support.jpg', photoAlt: 'Ecommerce specialist monitoring marketplace activity on a laptop' },
  'customer-support': { src: '/images/services/photos/customer-support.jpg', photoAlt: 'Customer support specialist handling customer inquiries at a desktop workstation' },
  'inventory-admin': { src: '/images/services/photos/inventory-admin.jpg', photoAlt: 'Warehouse team checking warehouse inventory beside stocked shelving' },
};

function ServiceCards() { return <div className="service-grid home-service-grid">{serviceContent.map((service) => {
  const photo = servicePhotos[service.slug] ?? { src: service.hero, photoAlt: service.heroAlt };
  return <Link className="service-card home-service-card" href={`/services/${service.slug}`} key={service.slug}><div className="home-service-media"><Image src={photo.src} alt={photo.photoAlt} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" /></div><div className="home-service-copy"><span className="service-kicker">Specialist support</span><h3>{service.name}</h3><p>{service.short}</p><span className="text-link">See the workflow and boundaries <ArrowIcon /></span></div></Link>;
})}</div>; }

export function HomePage() {
  const latest = blogPosts.slice(0, 3);
  return <div className="home design-commerce">
    <section className="hero">
      <div className="hero-copy"><p className="eyebrow">Ecommerce operations, made delegable</p><h1>Extra hands for <em>your online store.</em></h1><p className="hero-body">Build focused remote support around catalog, orders, returns, marketplaces, customer care, and inventory - without handing off the decisions your team must own.</p><div className="hero-actions"><CTA id="cta-home-hero-bookcall">Book a free consultation</CTA><Link className="quiet-link" href="/services">Explore specialist roles</Link></div><div className="principles">{['Focused workflows','Explicit boundaries','Reviewable evidence'].map((item) => <div key={item}><CheckIcon /><span>{item}</span></div>)}</div></div>
      <div className="hero-visual photo-media"><Image src="/specialist-studio/cover.webp" alt="Coral shipping box with a blue garment ready to pack" fill preload sizes="(max-width: 900px) 100vw, 54vw" /><div className="hero-label"><span>Catalog to orders to customers to evidence</span></div></div>
    </section>
    <section className="commerce-ribbon" aria-label="Ecommerce workflows"><div className="commerce-ribbon-track"><span>Catalog accuracy</span><span>Order visibility</span><span>Return coordination</span><span>Channel oversight</span><span>Customer context</span><span>Inventory evidence</span><span aria-hidden="true">Catalog accuracy</span><span aria-hidden="true">Order visibility</span><span aria-hidden="true">Return coordination</span><span aria-hidden="true">Channel oversight</span><span aria-hidden="true">Customer context</span><span aria-hidden="true">Inventory evidence</span></div></section>
    <section className="section intro"><p className="eyebrow">Support shaped around the operation</p><div><h2>Delegation works when the handoff is visible.</h2><p>Give a capable assistant a defined queue, approved sources, a completion standard, and an escalation owner. The role can move repeatable work forward while your team keeps authority over pricing, payments, policy, inventory, compliance, and material customer outcomes.</p></div></section>
    <section className="section services"><div className="section-heading"><p className="eyebrow">Focused ecommerce roles</p><h2>Choose the queue that needs a dependable owner.</h2><p>Each service page shows the working inputs, step-by-step operating pattern, deliverables, quality controls, and decisions that stay with your organization.</p></div><ServiceCards /></section>
    <WorkflowExample />
    <section className="section operating-model"><div className="model-copy"><p className="eyebrow">A controlled launch</p><h2>Start with one workflow you can inspect.</h2><p>A broad list of tasks is difficult to hire for and harder to manage. A named queue creates a fairer test for the assistant and better evidence for the manager.</p><CTA id="cta-home-method-consultation">Map the first handoff</CTA></div><div className="operations-board"><div><span>Input</span><strong>Approved sources</strong><p>Define which records are trustworthy and what happens when they conflict.</p></div><div><span>Work</span><strong>Repeatable preparation</strong><p>Make the routine path clear enough to follow and document.</p></div><div><span>Review</span><strong>Observable output</strong><p>Check completion, source notes, and exceptions against a concise rubric.</p></div><div><span>Escalate</span><strong>Named owner</strong><p>Stop at pricing, payments, policy, risk, or any decision outside authority.</p></div></div></section>
    <section className="section team-proof"><div className="team-proof-media"><Image src="/images/team-bacolod.jpg" alt="Stealth Agents operations team outside the Bacolod office" fill sizes="(max-width: 900px) 100vw, 48vw" /></div><div><p className="eyebrow">Supported by Stealth Agents</p><h2>Role design backed by an established staffing operation.</h2><p className="lead">Ecommerce Virtual Assistant is a Stealth Agents subsidiary. The operating model combines commerce-specific role design with a broader staffing and support organization.</p><ul><li>Role briefs shaped around your actual systems and queue</li><li>Defined permissions, review points, and escalation ownership</li><li>A documented starting scope before responsibilities expand</li></ul><Link className="text-link" href="/about">How we design accountable roles <ArrowIcon /></Link></div></section>
    <section className="section boundary-band"><div><p className="eyebrow">The boundary matters</p><h2>Support is not a transfer of accountability.</h2></div><div className="boundary-columns"><div><h3>Assistants can</h3><ul><li>Prepare records from approved information</li><li>Maintain queues, notes, and follow-up</li><li>Send authorized routine communication</li><li>Surface exceptions with complete context</li></ul></div><div><h3>Your team retains</h3><ul><li>Pricing, payment, and financial approval</li><li>Policy, compliance, and legal judgment</li><li>Product claims and inventory commitments</li><li>Material customer and channel decisions</li></ul></div></div></section>
    <section className="section journal"><div className="section-heading"><p className="eyebrow">Field notes</p><h2>Practical guidance for stronger handoffs.</h2></div><div className="editorial-grid home-editorial-grid">{latest.map((post) => <EditorialCard key={post.slug} href={`/blog/${post.slug}`} image={post.thumbnail} label={post.category} title={post.title} summary={post.description} action="Read the field note" compact />)}</div></section>
    <section className="closing"><p className="eyebrow">Make room for accountable growth</p><h2>Turn one recurring queue into a role your team can trust.</h2><p>Bring the workflow, current owner, and systems. We will help define the role, boundaries, and next step.</p><CTA id="cta-home-closing-schedulecall" light>Book a free consultation</CTA></section>
  </div>;
}
