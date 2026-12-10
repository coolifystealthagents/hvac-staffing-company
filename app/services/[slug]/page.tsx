import { MappedServiceBrief, NewPublishedService } from "../published-service-catalog";
import { publishedSlugs, serviceBriefs } from "../published-service-data";
import { handoffExamples } from "./handoff-examples";
import './role-guide.css';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { site } from '@/lib/site';
import { serviceBySlug } from '@/lib/content';

export function generateStaticParams() { return [...site.services.map(({ slug }) => ({ slug })), ...publishedSlugs.map((slug) => ({ slug }))]; }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const mapped = serviceBriefs[slug]; if (mapped) return {title:mapped.title, description:mapped.deliverable, alternates:{canonical:`https://hvacstaffingcompany.com/services/${slug}`}, openGraph:{title:mapped.title, description:mapped.deliverable, images:[{url:`https://hvacstaffingcompany.com${mapped.photo}`,alt:mapped.alt}]}}; const service = serviceBySlug(slug);
  return service ? {
    title: service.name,
    description: service.short,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: { type: 'website', title: `${service.name} | HVAC Staffing Company`, description: service.short, images: [{ url: service.heroImage, alt: service.heroAlt }] },
  } : {};
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const brief = serviceBriefs[slug]; if (brief && !brief.existing) return <NewPublishedService service={brief} />; const service = serviceBySlug(slug); if (!service) notFound();
  const related = site.services.filter((item) => item.slug !== service.slug).slice(0, 3);

  const example = handoffExamples[service.slug];
  return <div className="role-guide">
    <div className="rg-top">
      <header className="rg-wrap rg-intro">
        <div className="rg-copy">
          <p className="rg-cap">HVAC office operations</p>
          <h1>{service.name}</h1>
          <p>{service.short}</p>
          <div className="rg-actions"><Link id={`cta-services-${service.slug}-bookcall`} className="rg-action" href="/contact-us">Discuss your service desk ↗</Link><Link className="rg-text-link" href="/services">Compare services</Link></div>
        </div>
        <figure className="rg-preview">
          <div className="rg-photo">{brief ? <Image src={brief.photo} alt={brief.alt} fill priority sizes="(max-width: 800px) 100vw, 46vw" /> : <Image src={service.heroImage} alt={service.heroAlt} fill priority sizes="(max-width: 800px) 100vw, 46vw" />}</div>
          <figcaption><small>At the dispatch desk</small><strong>{service.manual.startingScenarios[0]}</strong></figcaption>
        </figure>
      </header>
      <dl className="rg-wrap rg-facts">
        <div><dt>Best fit</dt><dd>HVAC service offices</dd></div>
        <div><dt>Starting input</dt><dd>{service.manual.inputsAccess[0]}</dd></div>
        <div><dt>First output</dt><dd>{service.manual.deliverables[0]}</dd></div>
        <div><dt>Review owner</dt><dd>Service manager</dd></div>
      </dl>
    </div>
    <nav aria-label="Service sections" className="rg-menu"><div className="rg-wrap">
      <a href="#overview">Overview</a><a href="#scope">Scope</a><a href="#workflow">Workflow</a><a href="#controls">Controls</a>{example && <a href="#example">Example handoff</a>}<a href="#faq">Questions</a><a href="#related">Related</a>
    </div></nav>
    <section id="overview" className="rg-wrap rg-band rg-lead">
      <div className="rg-head"><p className="rg-cap">Who this role is for</p><h2>The problem it addresses</h2></div><div>{[...service.manual.roleFit, ...service.manual.problem].map(item => <p key={item}>{item}</p>)}</div>
    </section>
    <section id="scope" className="rg-wrap rg-band ">
      <div className="rg-head"><p className="rg-cap">Service scope</p><h2>Scope of work</h2></div><div className="rg-panels">
        <article className="rg-panel"><h3>Inputs and access</h3><ul className="rg-list">{service.manual.inputsAccess.map(item => <li key={item}>{item}</li>)}</ul></article>
        <article className="rg-panel"><h3>Office responsibilities</h3><ul className="rg-list">{service.tasks.map(item => <li key={item}>{item}</li>)}</ul></article>
        <article className="rg-panel"><h3>What your team receives</h3><ul className="rg-list">{service.manual.deliverables.map(item => <li key={item}>{item}</li>)}</ul></article>
      </div>
    </section>
    <section id="workflow" className="rg-band rg-dark ">
      <div className="rg-wrap"><div className="rg-head"><p className="rg-cap">Workflow and deliverables</p><h2>From work order to handoff</h2></div><ol className="rg-steps">{service.manual.workflowSteps.map(step => <li key={step}>{step}</li>)}</ol></div>
    </section>
    <section id="controls" className="rg-wrap rg-band ">
      <div className="rg-head"><p className="rg-cap">Quality controls</p><h2>How the work is checked</h2></div><div className="rg-two"><article><h3>Before handoff</h3><ul className="rg-list">{service.manual.qualityControls.map(item => <li key={item}>{item}</li>)}</ul></article><article><h3>Decision boundaries</h3><ul className="rg-list">{service.manual.decisionBoundaries.map(item => <li key={item}>{item}</li>)}</ul></article></div>
    </section>
    <section id="scenarios" className="rg-wrap rg-band ">
      <div className="rg-head"><p className="rg-cap">Dispatch exceptions</p><h2>When a work order needs review</h2></div><div className="rg-two"><div><h3>Exception paths</h3><ul className="rg-list">{service.manual.exceptionPaths.map(item => <li key={item}>{item}</li>)}</ul></div><div><h3>Common starting scenarios</h3><ul className="rg-list">{service.manual.startingScenarios.map(item => <li key={item}>{item}</li>)}</ul></div></div>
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
    <section id="faq" className="rg-wrap rg-band rg-lead">
      <div className="rg-head"><p className="rg-cap">Frequently asked questions</p><h2>Before you get started</h2></div><div className="rg-questions">{service.manual.faqs.map(item => <details key={item.q}><summary>{item.q}</summary><p>{item.a}</p></details>)}</div>
    </section>
    <section id="related" className="rg-wrap rg-band ">
      <div className="rg-head"><p className="rg-cap">Related services</p><h2>Adjacent services</h2></div><div className="rg-related">{related.map(item => <Link key={item.slug} href={`/services/${item.slug}`}><strong>{item.name} ↗</strong><span>{item.short}</span></Link>)}</div>
    </section>
<section className="rg-end"><div className="rg-wrap"><h2>Start with a controlled handoff</h2><Link className="rg-action" id={`cta-services-${service.slug}-consultation`} href="/contact-us">Plan a free consultation ↗</Link></div></section>

      <MappedServiceBrief slug={slug} />
  </div>;
}
