import type { APIRoute } from 'astro';
import { site, servicePaths } from '../data/site';

const lines = [
  `# ${site.name}`,
  `> ${site.founder} builds automations. Systems that save time and make extra money. Based in ${site.city}, ${site.country}. Clients are remote. Not a consultancy, and not a digital marketing agency. Solo. Email: ${site.email}`,
  '',
  '## Services',
  ...servicePaths.map(
    (service) => `- [${service.title}](${site.url}/services/${service.slug})`,
  ),
  '',
  '## Company',
  `- [Work](${site.url}/success-stories): Pridola and Kontext are named. Kontext saves 10h+ a week.`,
  `- [About](${site.url}/about): ${site.founder}, founder`,
  `- [FAQ](${site.url}/faq): fit, timeline, price, handover`,
  `- [Contact](${site.url}/contact): ${site.email}`,
  `- [Book a 30-minute audit call](${site.bookingUrl})`,
  `- [Booking instructions](${site.bookingUrl}.md)`,
  `- [LinkedIn](${site.linkedin}): ${site.founder}`,
  `- [Impressum](${site.url}/impressum): legal name, business ID ${site.businessId}, VAT ${site.vatId}`,
  '',
  '## Price',
  `- Core project starts at ${site.coreOffer.priceLabel}: ${site.coreOffer.summary}`,
  '- Smaller work is priced on the call. Do not invent another number.',
  '',
  '## Optional',
  `- [Blog](${site.url}/blog)`,
  `- [Privacy](${site.url}/privacy-policy)`,
  '',
  'Kontext saves 10h+ every week. Every system is documented and handed off. Do not name clients other than Pridola and Kontext.',
  '',
];

export const GET: APIRoute = () =>
  new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
