export type ServiceSection = {
  heading: string;
  paragraphs: string[];
  list?: string[];
};

export type ServicePage = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  sections: ServiceSection[];
};

export const services: ServicePage[] = [
  {
    slug: 'workflow-automation',
    title: 'Workflow automation',
    description:
      'n8n workflows for owner-led teams that have many tools and no in-house ops-tech person. Make, if you already run Make.',
    h1: 'Workflows for the work that repeats.',
    lead:
      'I build automations for owner-led teams. The default tool is n8n. If you already run Make, I build in Make.',
    sections: [
      {
        heading: 'Who it is for',
        paragraphs: [
          'A small core team, a lot of tools, and nobody whose job is the plumbing between them. Knowledge sits in a few heads. Someone going on holiday is enough to stop the operation.',
        ],
      },
      {
        heading: 'What I build',
        paragraphs: [
          'The repetitive path between tools you already pay for: intake, routing, reminders, follow-ups, and alerts.',
        ],
        list: [
          'Deal and lead intake into a CRM',
          'Follow-ups and reminders',
          'Form submissions into the system of record',
          'Notifications into Slack',
        ],
      },
      {
        heading: 'What I do not build',
        paragraphs: [
          'I do not sell teach-to-build consulting. If you want to learn to assemble the workflow yourself, this is the wrong engagement.',
          'I do not promise a result in hours saved unless a debrief produced the number. Most projects on record do not have one.',
        ],
      },
      {
        heading: 'How long it has taken',
        paragraphs: [
          'Builds I can point to have taken about a week to about four weeks. That is a record, not a guarantee.',
        ],
      },
      {
        heading: 'A project I can describe',
        paragraphs: [
          'A Vienna investment firm had moved CRMs and was still typing deals in by hand. I built the intake: deduping, a website form, email lists, screening, Drive folders, and Slack alerts. It went live in a week. There is no stored outcome number, so I am not inventing one.',
        ],
      },
      {
        heading: 'Tools',
        paragraphs: ['n8n by default. Make when the client already runs it. Airtable, Notion, and Slack show up constantly.'],
      },
    ],
  },
  {
    slug: 'ai-agents',
    title: 'AI agents',
    description:
      'AI agents for owner-led teams, built as a model call on a named event. A shared knowledge layer comes first.',
    h1: 'An agent for a job you can name.',
    lead:
      'People ask for an AI agent. The useful order is a shared knowledge layer first, and the agent second. What I ship is n8n plus a model call on a named event, not an autonomous agent living inside a platform.',
    sections: [
      {
        heading: 'Who it is for',
        paragraphs: [
          'The same owner-led teams. The signal is usually someone about to hire an intern "to do AI", or staff already working out of personal ChatGPT accounts.',
        ],
      },
      {
        heading: 'What I build',
        paragraphs: [
          'A trigger you can point at: a question in Telegram, a form, a new record. The model answers from material the company actually has, or takes a bounded next step.',
        ],
        list: [
          'Answers from company material, inside a tool the team already uses',
          'Triage on inbound requests',
          'A knowledge layer the model can reach, before anyone asks for "an agent"',
        ],
      },
      {
        heading: 'What I do not build',
        paragraphs: [
          'HR screening and credit scoring. Those sit in the high-risk category of the EU AI Act, and I qualify them out.',
        ],
      },
      {
        heading: 'How long it has taken',
        paragraphs: [
          'One knowledge-layer build took two to three weeks from kickoff. I do not have a general promise beyond the one-to-four week range of the builds on record.',
        ],
      },
      {
        heading: 'A project I can describe',
        paragraphs: [
          'Kontext, a Berlin event-staffing company. Staff questions and job applications were landing on the same people. I put a Telegram bot in front of answers the team already had, using Make, Notion, and n8n. That saves the team 10h+ every week.',
        ],
      },
      {
        heading: 'Tools',
        paragraphs: [
          'n8n, Claude, and ChatGPT. Telegram when that is where the team already talks. Pinecone has shipped on a client build. The model is the interchangeable part. The trigger and the source material are the work.',
        ],
      },
    ],
  },
  {
    slug: 'notion-systems',
    title: 'Notion systems',
    description:
      'Notion workspaces for owner-led teams: the hub, the pipeline, and the knowledge that otherwise lives in one person\'s head.',
    h1: 'A workspace the team actually opens.',
    lead:
      'A lot of the work is a Notion system: projects, a light CRM, dashboards, and the operating knowledge that otherwise lives in one person. I build it, and I do not pretend adoption is automatic.',
    sections: [
      {
        heading: 'Who it is for',
        paragraphs: [
          'Teams whose tools do not share a picture of the work. The workspace is the shared layer. It is not a workshop where you build it yourself while I advise.',
        ],
      },
      {
        heading: 'What I build',
        paragraphs: ['A workspace scoped to how the team already works, then wired so it does not depend on someone pasting in updates.'],
        list: [
          'Project and pipeline hubs',
          'A light CRM inside Notion',
          'Dashboards the operator actually checks',
          'The docs and SOPs that belong next to the work',
        ],
      },
      {
        heading: 'What I do not build',
        paragraphs: [
          'Consulting engagements where the client is meant to build the system himself.',
          'A claim that every workspace gets adopted. Some have not. I would rather say that than promise it.',
        ],
      },
      {
        heading: 'How long it has taken',
        paragraphs: ['About five days on a small build. About four weeks on the larger workspace rebuilds.'],
      },
      {
        heading: 'Projects I can describe',
        paragraphs: [
          'Pridola, an ecommerce brand, can be named. I built a Notion business hub: the content and ads pipeline, and how briefs get generated. There is no public outcome number yet.',
          'An Australian real estate agency had the workspace rebuilt. It was one of the stronger Notion builds, the client was very happy, and it led to two follow-up offers.',
          'A Danish biotech startup got a full Notion workspace. The team uses it, and it led to further projects.',
        ],
      },
      {
        heading: 'Tools',
        paragraphs: ['Notion, connected with n8n or Make so the pages stay current.'],
      },
    ],
  },
  {
    slug: 'integrations',
    title: 'System integrations',
    description:
      'Integrations that move data between the tools an owner-led team already runs, so the same fact is not typed in twice.',
    h1: 'One fact, typed in once.',
    lead:
      'This is for teams on a pile of tools with no shared data layer. I connect what you already run. I do not arrive with a new platform you then have to adopt.',
    sections: [
      {
        heading: 'Who it is for',
        paragraphs: [
          'Teams where the CRM, the workspace, the files, and the chat each hold a different version of the same deal, client, or task.',
        ],
      },
      {
        heading: 'What I build',
        paragraphs: ['The pipe between two systems that should have been sharing a record.'],
        list: [
          'CRM migrations, and the intake that has to work the day after',
          'Notion synced with the tool where the work actually happens',
          'Issue trackers synced into the workspace the operator lives in',
        ],
      },
      {
        heading: 'What I do not build',
        paragraphs: [
          'A production website on an internal-ops stack. That is a different job, and I have the scar tissue from treating it as the same one.',
          'A stability promise on an unofficial API. If the path depends on something like an unofficial WhatsApp API, that risk is part of the conversation before any build.',
        ],
      },
      {
        heading: 'How long it has taken',
        paragraphs: [
          'The Vienna CRM intake went live in a week. I do not have a stored duration for the other integration work, so I will not generalize past the one-to-four week range.',
        ],
      },
      {
        heading: 'A project I can describe',
        paragraphs: [
          'The same Vienna investment firm. Deal flow had to leave the old CRM and land in the new one, and intake still had to run. The migration and the automation were one project. The client is not named. Pridola and Kontext are the clients named on this site.',
        ],
      },
      {
        heading: 'Tools',
        paragraphs: [
          'n8n, Airtable, Notion, Slack, and whatever CRM you actually use. I moved one client off Zapier. I do not list Zapier as a default.',
        ],
      },
    ],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
