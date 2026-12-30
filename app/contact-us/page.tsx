import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { LeadForm } from '@/components/LeadForm';
import { ReviewsMarquee } from '@/components/ReviewsMarquee';
import reviewData from '@/app/data/review-provenance.json';
import { ArrowIcon, CheckIcon } from '@/components/Icons';
import { serviceContent } from '@/lib/service-content';
import { site } from '@/lib/site';
import './contact.css';
import './contact-optimization.css';
import TeamFilm from "../TeamFilm";


export const metadata: Metadata = { title: 'Contact Us | Free Ecommerce Staffing Consultation', description: 'Book a free consultation about remote ecommerce operations support. Tell us about your workflow, systems, and hiring priorities.', alternates: { canonical: '/contact-us' } };

export default function ContactPage() {
  const schema = { '@context': 'https://schema.org', '@type': 'ContactPage', name: `Contact ${site.name}`, url: `https://${site.domain}/contact-us`, description: 'Free ecommerce operations staffing consultation.', breadcrumb: { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `https://${site.domain}` }, { '@type': 'ListItem', position: 2, name: 'Contact Us', item: `https://${site.domain}/contact-us` }] } };
  return <><div className="contact-page">
    <section className="contact-first-fold">
      <div className="contact-intro">
        <p className="eyebrow">Free ecommerce staffing consultation</p>
        <h1>Tell us where the ecommerce queue is getting stuck.</h1>
        <p className="contact-lead">Share the recurring work, current systems, and decisions your team needs to keep. We will use that context to prepare a focused role conversation.</p>
        <div className="contact-tags" aria-label="Consultation focus">
          <span>Recurring queue</span><span>Current systems</span><span>Decision boundaries</span>
        </div>
        <div className="contact-call-card">
          <p className="eyebrow">What the first call covers</p>
          <dl>
            <div><dt>Recurring work</dt><dd>The recurring work and present owner</dd></div>
            <div><dt>Systems</dt><dd>Storefront, marketplace, helpdesk, and inventory systems</dd></div>
            <div><dt>Boundaries</dt><dd>Policy, payment, inventory, and escalation boundaries</dd></div>
          </dl>
        </div>
      </div>
      <div id="contact-form" className="contact-form-card"><p className="eyebrow">Book a free call</p><h2>Start with the workflow.</h2><p>Tell us enough to prepare a useful conversation. Do not include passwords, payment details, customer records, or other sensitive data.</p><LeadForm source="contact-page-consultation" /></div>
    </section>
    <section className="parent-brand-section"><div className="parent-team"><Image src="/images/team-bacolod.jpg" alt="Stealth Agents team gathered in front of Bacolod City Government Center" width={953} height={540} sizes="(max-width: 1050px) 100vw, 54vw" /></div><div className="parent-story"><p className="eyebrow">Ecommerce expertise. Stealth Agents support.</p><div className="official-team-plate"><Image className="parent-logo" src="/images/stealth-agents-logo-black.png" alt="Stealth Agents" width={149} height={50} /><span>Official team, Bacolod</span></div><h2>Commerce-focused roles, backed by managed support.</h2><p>{site.name} keeps the ecommerce workflow, operating brief, and decision boundaries at the center of the role.</p><p>Stealth Agents provides the managed-service layer around that role: role scoping, vetted candidates, onboarding guidance, performance oversight, and replacement support.</p><Link className="button primary" href="#contact-form">Book a free call <ArrowIcon /></Link></div></section>
    <section className="contact-reviews-band" aria-labelledby="contact-reviews-heading"><div className="contact-reviews-inner"><p id="contact-reviews-heading" className="eyebrow reviews-label">StealthAgents reviews</p><ReviewsMarquee reviews={reviewData.records} /><p className="review-source">Verified review excerpts from the <a href={reviewData.source} rel="noopener noreferrer">official StealthAgents website</a>. Names and wording retained from the approved source.</p></div></section>
    <section className="contact-section process-section"><div className="contact-container"><div className="section-heading"><p className="eyebrow">What happens next</p><h2>A clear path from request to controlled launch.</h2></div><div className="scenario-grid"><article><h3>Workflow discovery</h3><p>We discuss the recurring queue, current owner, systems, handoffs, and the exceptions that still need judgment.</p></article><article><h3>Role and boundary design</h3><p>We define useful inputs, observable outputs, permissions, quality checks, and decisions that remain with your team.</p></article><article><h3>Candidate matching</h3><p>The role brief becomes a practical lens for evaluating communication, operating fit, and relevant strengths.</p></article><article><h3>Controlled launch</h3><p>Begin with a bounded batch, inspect the evidence, coach against a short rubric, and expand only after the queue is stable.</p></article></div></div></section>
    <section className="contact-section prepare-section"><div className="contact-container paired-lists"><div><p className="eyebrow">Bring to the call</p><h2>Four useful pieces of context</h2><div className="contact-checks">{['The recurring work and present owner','Storefront, marketplace, helpdesk, and inventory systems','What complete and on-time means','Policy, payment, inventory, and escalation boundaries'].map((item) => <div key={item}><CheckIcon /><span>{item}</span></div>)}</div></div><div><p className="eyebrow">Keep out of the form</p><h2>Protect sensitive information</h2><p>Do not submit credentials, full payment information, customer records, health information, confidential contracts, or marketplace secrets. The first conversation only needs enough operational context to understand the role.</p><p>Access, privacy, retention, and system permissions should be addressed through your approved security process before work begins.</p></div></div></section>
    <section className="contact-section"><div className="contact-container"><div className="section-heading"><p className="eyebrow">Common starting points</p><h2>Explore a focused support role.</h2></div><div className="service-grid">{serviceContent.map((service) => <Link className="service-card" href={`/services/${service.slug}`} key={service.slug}><h3>{service.name}</h3><p>{service.short}</p><span className="text-link">Review the workflow <ArrowIcon /></span></Link>)}</div></div></section>
    <section className="contact-section faq-section"><div className="faq-container"><div className="faq-heading"><p className="eyebrow">Before you reach out</p><h2>Frequently asked questions</h2></div><div className="faq-grid"><details><summary>What can an ecommerce virtual assistant support?</summary><p>An assistant can prepare catalog records, maintain order and return queues, coordinate routine marketplace work, answer from approved guidance, and organize inventory reports. Exact scope depends on your systems and decision boundaries.</p></details><details><summary>Can an assistant change prices or approve refunds?</summary><p>Not by default. Pricing, material refunds, policy exceptions, payment decisions, inventory commitments, and other commercial authority remain with designated owners unless your written control explicitly permits a narrow action.</p></details><details><summary>Can we begin with one workflow?</summary><p>Yes. A bounded first queue makes access, evidence, coaching, and exception handling easier to test before the role expands.</p></details><details><summary>What happens after a successful form submission?</summary><p>You will continue to a confirmation page where you can choose a consultation time. We only show that step after the lead request has been accepted by a configured delivery path.</p></details></div></div></section>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
  </div>
<TeamFilm page="contact" /></>;
}
