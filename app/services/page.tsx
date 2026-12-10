import { PublishedServiceDirectory } from "./published-service-catalog";
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { site } from '@/lib/site';
import { ArrowIcon } from '@/components/Icons';

export const metadata: Metadata = {
  title: 'HVAC Office Staffing Services',
  description: `Explore remote support roles shaped for ${site.audience}.`,
  alternates: { canonical: '/services' },
  openGraph: {
    type: 'website',
    title: 'HVAC Office Staffing Services | HVAC Staffing Company',
    description: `Explore remote support roles shaped for ${site.audience}.`,
    images: [{ url: '/hvac-services-workflow.jpg', alt: 'HVAC service manager and operations coordinator mapping a dispatch workflow at a workshop table' }],
  },
};

export default function ServicesPage() {
  return <div>
    <header className="services-hero"><div><p className="kicker">HVAC office operations</p><h1>Eight support lanes. One controlled service system.</h1><p>Build remote office capacity around documented queues, visible evidence, named reviewers, and explicit escalation. Your team keeps every technical and business decision.</p><div className="hero-actions"><Link className="button primary" href="/contact-us">Map your first workflow <ArrowIcon /></Link><a className="quiet-link" href="#service-directory">Compare the service lanes</a></div></div><div className="services-hero-image"><Image src="/hvac-services-workflow.jpg" alt="HVAC service manager and operations coordinator mapping a dispatch workflow at a workshop table" fill priority sizes="(max-width: 800px) 100vw, 50vw" /></div></header>
    <section className="service-system" id="service-directory"><div className="system-title"><p className="kicker">Complete offering</p><h2>Choose the queue that needs a dependable owner.</h2><p>Each service is a distinct destination and starting scope. The final role is shaped around your systems, approved procedures, access controls, and review capacity.</p></div><div className="service-directory">{site.services.map((service) => <Link href={`/services/${service.slug}`} key={service.slug}><Image className="standard-service-thumb" src={`/specialist-studio/catalog/${service.slug}.webp`} alt="" width={1200} height={800} sizes="(max-width: 700px) 100vw, 25vw" loading="lazy"/><div><h3>{service.name}</h3><p>{service.short}</p></div><span>View service scope <ArrowIcon /></span></Link>)}</div></section>
    <section className="selection-guide" aria-label="Which desk should take the request?">
      <h2>Which desk should take the request?</h2>
      <div><h3>A visit is already booked</h3><p>Dispatch needs the job number, technician assignment and approved arrival window. A missing part also needs its supplier reference.</p></div>
      <div><h3>The job is complete</h3><p>Send renewal reminders to the maintenance-plan desk. Send warranty evidence to parts administration with the equipment serial and service record.</p></div>
    </section>
    <section className="service-flow" aria-label="Service workflow"><div><strong>Request enters</strong><span>Use an approved source and required fields.</span></div><i aria-hidden="true" /><div><strong>Support prepares</strong><span>Follow the documented scope and record exceptions.</span></div><i aria-hidden="true" /><div><strong>QA checks</strong><span>Inspect completeness, source, status, and next owner.</span></div><i aria-hidden="true" /><div><strong>Your team decides</strong><span>Keep technical, safety, financial, and policy authority.</span></div></section>
    <section className="boundary-band"><h2>A staffing role is not a transfer of authority.</h2><p>Remote staff can prepare, update, organize, communicate from approved guidance, and surface exceptions. Licensed work, diagnosis, safety, pricing, customer commitments, payments, and policy decisions stay with your authorized team.</p></section>
    <section className="section service-faq"><p className="kicker">Starting well</p><h2>Questions about the service system</h2><details><summary>Do we need to delegate an entire department?</summary><p>No. A narrow, recurring queue is easier to document, review, and improve.</p></details><details><summary>Can support span more than one service?</summary><p>Yes, after the initial workflow is stable and the ownership boundaries remain clear.</p></details><details><summary>Who approves the completed work?</summary><p>Your business names the reviewer and retains authority for every technical, financial, safety, and customer decision.</p></details><details><summary>What should we bring to the first conversation?</summary><p>Bring one recurring queue, the system where it enters, an example of a complete output, and the person who owns exceptions.</p></details><p className="proof-note">Approved first-party StealthAgents client feedback and its source attribution are available on the consultation page. The reviews describe managed staffing support and are not presented as HVAC-specific performance claims.</p><Link className="button primary" href="/contact-us">Discuss your office workflow</Link></section>

      <PublishedServiceDirectory />
  </div>;
}
