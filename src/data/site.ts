export const site = {
  name: 'Fluence',
  url: 'https://fluence-agency.com',
  email: 'nooa@fluence-agency.com',
  founder: 'Nooa Adams',
  description:
    'Nooa Adams builds automations and AI systems for owner-led teams. Based in Tampere, Finland, working with clients remotely.',
  street: 'Juolukkakuja 6',
  postalCode: '33310',
  city: 'Tampere',
  country: 'Finland',
  countryCode: 'FI',
  businessId: '3650424-3',
  vatId: 'FI36504243',
  bookingUrl: 'https://cal.com/nooa-adams-fzrvip/strategy',
  linkedin: 'https://www.linkedin.com/in/nooa-adams',
  coreOffer: {
    name: 'Context system and one factory',
    summary:
      'A context system, the company knowledge base, and one factory: an automated system in a single area of the business.',
    minPrice: 8000,
    currency: 'EUR',
    priceLabel: '€8,000',
  },
} as const;

export const servicePaths = [
  { slug: 'workflow-automation', title: 'Workflow automation' },
  { slug: 'ai-agents', title: 'AI agents' },
  { slug: 'notion-systems', title: 'Notion systems' },
  { slug: 'integrations', title: 'System integrations' },
] as const;
