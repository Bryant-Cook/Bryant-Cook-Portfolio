// src/data/site.js
// All page copy lives here. Edit this file to change what the site says.

export const person = {
  name: 'Bryant Cook',
  role: 'Senior Front-End Engineer',
  location: 'Syracuse, NY',
  email: 'hello@bryantcook.com',
  linkedin: 'https://www.linkedin.com/in/cookbryant/',
  github: 'https://github.com/Bryant-Cook',
  url: 'https://bryantcook.com',
  description:
    'Bryant Cook is a front-end engineer in Syracuse, NY, who builds fast, accessible sites for global brands in Salesforce Commerce Cloud, WordPress, and Astro.',
};

// Lighthouse scores shown in the hero report.
// Update the numbers and the date after each new run.
export const report = {
  site: 'theepicstorm.com',
  url: 'https://www.theepicstorm.com/',
  device: 'Desktop',
  measured: 'December 2026',
  // Plain-words meaning of the scores, for readers who do not know Lighthouse.
  about: 'Lighthouse is Google’s test of a page’s speed, accessibility, coding practices, and SEO, each scored from 0 to 100.',
  mobile: 'On mobile it scores 97, 100, 100, and 100.',
  scores: [
    { label: 'Performance', value: 100 },
    { label: 'Accessibility', value: 100 },
    { label: 'Best Practices', value: 100 },
    { label: 'SEO', value: 100 },
  ],
};

export const focus = [
  {
    title: 'Accessibility',
    text: 'I build responsive, semantic HTML first and add ARIA only where it helps. On Lee and Wrangler, a teammate and I brought the Lighthouse SEO and accessibility scores to 100.',
  },
  {
    title: 'Performance',
    text: 'Optimization is what I do best. I find what makes a page slow, such as image weight, blocking scripts, and layout shift. Then I fix it, or I write the ticket that gets it fixed.',
  },
  {
    title: 'Global sites',
    text: 'One release goes out in many countries and languages at once. I build and maintain pages and emails across locales in SFCC and SFMC, on a team that spans time zones.',
  },
  {
    title: 'Automation',
    text: 'If I do a task twice, I script it. At Kontoor, I automated site transitions and email builds. For my own business, tools in Python, Bash, and PHP run the video, email, shipping, and social work.',
  },
  {
    title: 'Marketing & development',
    text: 'I work on the digital operations team, between marketing and development. Peers say my most valuable skill is translating between the two: I turn campaign goals into specs that developers can build, and I explain technical limits in plain terms.',
  },
  {
    title: 'A designer’s eye',
    text: 'I spent eleven years as a designer before I moved into development. I build to spec, I catch the details that others miss, and I can tell when a page looks wrong.',
  },
];

export const work = [
  {
    id: 'kontoor',
    title: 'Lee & Wrangler',
    org: 'Kontoor Brands',
    role: 'Front-End Engineer',
    years: '2022 to now',
    stack: ['Salesforce Commerce Cloud (SFCC)', 'Salesforce Marketing Cloud (SFMC)', 'Amplience', 'HTML', 'SCSS', 'JavaScript'],
    summary:
      'I am on the digital operations team, between marketing and development. I build storefront pages and emails for Lee and Wrangler, and I worked on Rock & Republic until the brand was sold. The team is global, so most of my work ships in many locales and languages at the same time.',
    points: [
      'Automated site transitions and email builds. Work that took a former teammate weeks now runs instantly.',
      'Led the global rollout of new, accessible size charts.',
      'Managed our accessibility partners, UsableNet and Level Access. I triaged their audit findings into developer tickets, and I fixed the issues in the code I had access to.',
      'With one teammate, brought Lighthouse accessibility and SEO scores to 100 on both sites.',
      'Served as product owner for site content for several months. I ran the backlog, turned requests from business and regional teams into developer tickets, and tested and signed off on releases.',
      'Write the performance and optimization tickets that the platform team uses to fix slow pages.',
    ],
    links: [
      { label: 'lee.com', href: 'https://lee.com/' },
      { label: 'wrangler.com', href: 'https://wrangler.com/' },
    ],
  },
  {
    id: 'morning-readout',
    title: 'Morning Readout',
    org: 'My own projects',
    role: 'Designer & developer',
    years: '2026',
    stack: ['TypeScript', 'React', 'Next.js', 'Cloudflare Workers', 'Vitest', 'Lighthouse'],
    summary:
      'Three free web tools for problems I see every day on global storefronts. Anyone can use them without an account, and each one can email a short report every morning. I design them and direct the AI coding agents that write the code: I decide what each tool does, how it looks, and the rules it follows, and I test each one in the browser.',
    points: [
      'Localization Checker compares every language version of a page with the original. It finds untranslated text, text in the wrong language, hreflang and canonical errors, wrong currencies, and links to another country’s site.',
      'Performance Monitor tracks Core Web Vitals from real Chrome visitors and Lighthouse lab tests for any list of sites, with 25 weeks of trends.',
      'Job Finder searches about 30,000 openings from company job boards, USAJOBS, and other job sites, and ranks them in the browser by title, skills, distance, and pay.',
      'Each tool is a static Next.js site on a Cloudflare Worker on the free plan. The Worker has 10 ms of CPU for each request, so the heavy work runs in the browser or in a morning job on my Mac.',
      'All three are built to WCAG 2.2 AA, with light and dark modes that work down to a 320-pixel phone screen.',
    ],
    links: [{ label: 'morningreadout.com', href: 'https://morningreadout.com/' }],
  },
  {
    id: 'tes',
    title: 'The EPIC Storm',
    org: 'My own business',
    role: 'Founder, designer, & developer',
    years: '2015 to now',
    stack: ['WordPress', 'WooCommerce', 'PHP', 'MySQL', 'Vue', 'SCSS', 'Cloudflare'],
    summary:
      'A strategy site and store for a Magic: The Gathering deck that I play and teach. I designed and built every part of it: the theme, the store, the database of deck versions and match results, and the plugins around them.',
    points: [
      'Scores 100 in all four Lighthouse categories on desktop, and 97, 100, 100, 100 on mobile.',
      'Vue pages read match data from a custom REST API and MySQL tables that I designed.',
      'TES Mailer, my WordPress plugin, replaced Mailchimp. It builds newsletters from YouTube data and sends all store email through Amazon SES.',
      'TES Shipping quotes live USPS rates at checkout and buys labels through Shippo and EasyPost.',
      'TES Social lets me write a post once and schedule it to Bluesky, Discord, X, and more.',
    ],
    links: [{ label: 'theepicstorm.com', href: 'https://www.theepicstorm.com/' }],
  },
  {
    id: 'pipeline',
    title: 'YouTube video pipeline',
    org: 'My own business',
    role: 'Developer',
    years: '2023 to now',
    stack: ['Python', 'Bash', 'ExtendScript', 'Whisper', 'YouTube Data API'],
    summary:
      'My channel posts three full videos a week. One command takes the raw recordings and builds the Premiere Pro timeline, writes subtitles with Whisper, fixes Magic card names in them, and fills in YouTube Studio.',
    points: [
      'I license a clean copy of the pipeline to other creators.',
      'The client version runs on both macOS and Windows.',
      'Every step reads back its result, so a failed upload step stops the run.',
    ],
    links: [],
  },
];

export const otherWork = [
  {
    title: 'Huffman Law Firm',
    text: 'A static marketing site for a law firm in Auburn, NY, with local SEO and a PHP contact form.',
    href: 'https://www.huffmanlawpc.com/',
  },
  {
    title: 'YouTube Channel Manager',
    text: 'A Vue dashboard and a Chrome extension for my channel. It bulk-edits video descriptions with backups for one-click undo, pins and answers comments, and checks SEO rules in YouTube Studio.',
  },
  {
    title: 'Discord Auto-Moderator',
    text: 'A Discord bot that stops spam on my community server with honeypot channels and member reports.',
  },
  {
    title: 'HoMM3 Online',
    text: 'A 1999 PC game that runs in a Docker container on a VPS and streams to any browser.',
    href: 'https://homm3online.com/',
  },
];

export const experience = [
  {
    org: 'Kontoor Brands',
    place: 'Remote',
    roles: [{ title: 'Front-End Engineer', years: 'Oct 2022 to now' }],
    text: 'Digital operations, between marketing and development. Storefronts and email for Lee, Wrangler, and formerly Rock & Republic, in SFCC and SFMC.',
  },
  {
    org: 'The EPIC Storm',
    place: 'Remote',
    roles: [{ title: 'Founder, designer, & developer', years: 'May 2015 to now' }],
    text: 'Website, store, YouTube channel, and the tools behind them. I also lead a small team of writers, editors, and video makers.',
  },
  {
    org: 'Pinckney Hugo Group',
    place: 'Syracuse, NY',
    roles: [
      { title: 'Senior Digital Designer', years: 'Jul 2018 to Oct 2022' },
      { title: 'Digital Designer', years: 'Jul 2015 to Jul 2018' },
      { title: 'Junior Digital Designer', years: 'Jul 2013 to Jul 2015' },
    ],
    text: 'Designed and coded landing pages, email, and HTML5 ads for brands such as Welch Allyn, Kidde, and BUSH’S Beans. Trained junior designers in responsive email and banner ads.',
  },
  {
    org: 'WYNIT Distribution',
    place: 'Syracuse, NY',
    roles: [{ title: 'Associate Graphic Designer', years: 'Dec 2011 to Jul 2013' }],
    text: 'Email campaigns, trade show materials for CES in Las Vegas, and daily sell sheets for a technology distributor.',
  },
];

export const education = {
  school: 'SUNY Oswego',
  degree: 'BFA, Graphic Design',
  year: '2011',
};

export const skills = [
  { group: 'Front end', items: ['HTML', 'CSS & SCSS', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Vue', 'Astro', 'WCAG 2.2 AA'] },
  { group: 'Platforms', items: ['Salesforce Commerce Cloud (SFCC)', 'Salesforce Marketing Cloud (SFMC)', 'Amplience', 'WordPress', 'WooCommerce'] },
  { group: 'Back end & scripts', items: ['PHP', 'MySQL', 'Python', 'Bash', 'REST APIs'] },
  { group: 'Speed & delivery', items: ['Lighthouse', 'Core Web Vitals', 'Cloudflare Workers', 'Git & GitHub', 'AI coding agents', 'Agile'] },
  { group: 'Design', items: ['Figma', 'Photoshop', 'Illustrator', 'After Effects', 'Premiere Pro'] },
];

// Resume (PDF). Run `npm run resume` after you change this or the data above.
export const resume = {
  file: '/Bryant-Cook-Resume.pdf',
  summary:
    'Front-end engineer with 15 years in design and development, focused on performance. On Kontoor’s digital operations team, I connect marketing and development and build fast, accessible pages and emails for Lee and Wrangler in many languages.',
  jobs: [
    {
      org: 'Kontoor Brands (Lee, Wrangler, Rock & Republic)',
      place: 'Remote',
      roles: [{ title: 'Front-End Engineer', years: 'Oct 2022 to now' }],
      points: [
        'Build storefront pages and emails in Amplience, Salesforce Commerce Cloud, and Marketing Cloud in many languages.',
        'Automated site transitions and email builds. Work that took a former teammate weeks now runs instantly.',
        'Turn campaign goals from marketing into specs that developers can build, as the link between the two teams.',
        'Led the global rollout of new, accessible size charts.',
        'Managed accessibility partners UsableNet and Level Access: triaged their audits into dev tickets and fixed what I could.',
        'With one teammate, brought Lighthouse accessibility and SEO scores to 100 on lee.com and wrangler.com.',
        'Served several months as content product owner: ran sprint tickets and gave editors the Amplience tools to build pages.',
        'Write the performance tickets the platform team uses to fix slow pages.',
      ],
    },
    {
      org: 'The EPIC Storm',
      place: 'Remote',
      roles: [{ title: 'Founder, designer, & developer', years: 'May 2015 to now' }],
      points: [
        'Designed and built a WordPress and WooCommerce store that scores 97 to 100 in every Lighthouse category.',
        'Built Vue pages on a custom REST API and MySQL tables for deck versions and match results.',
        'Wrote WordPress plugins for email (replaced Mailchimp, sends through Amazon SES), shipping labels, and social scheduling.',
        'Lead a team of writers, editors, and video makers, and quadrupled the YouTube channel in one year.',
      ],
    },
    {
      org: 'Pinckney Hugo Group',
      place: 'Syracuse, NY',
      roles: [
        { title: 'Senior Digital Designer', years: 'Jul 2018 to Oct 2022' },
        { title: 'Digital Designer', years: 'Jul 2015 to Jul 2018' },
        { title: 'Junior Digital Designer', years: 'Jul 2013 to Jul 2015' },
      ],
      points: [
        'Creative lead on Kidde and BUSH’S Beans. Designed and coded pages, emails, and HTML5 ads for them and Welch Allyn.',
        'Built pages to ADA and WCAG standards and tuned sites after launch for 90+ Google PageSpeed scores.',
        'Added analytics and user testing to campaigns. Trained and reviewed junior designers in responsive email and HTML5 ads.',
      ],
    },
  ],
  // Side projects: their own section, not under a job.
  projects: [
    {
      name: 'Morning Readout',
      url: 'https://morningreadout.com/',
      points: [
        'Designed three free TypeScript, React, and Next.js web tools, and directed the AI agents that wrote the code.',
      ],
    },
    {
      name: 'YouTube video pipeline',
      points: [
        'Wrote a Python pipeline that turns raw recordings into a fully edited, subtitled, and live YouTube video. Licensed to other creators.',
      ],
    },
    {
      name: 'Huffman Law Firm',
      url: 'https://www.huffmanlawpc.com/',
      points: [
        'Designed and built a marketing site for a law firm in Auburn, NY, with local SEO and a PHP contact form.',
      ],
    },
  ],
};
