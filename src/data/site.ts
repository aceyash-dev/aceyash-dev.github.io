export type PageId = 'work' | 'about' | 'skills' | 'contact';

export type ProjectLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type Project = {
  id: string;
  name: string;
  /** Cover art for the accordion gallery panel. */
  cover: string;
  category: string;
  tagline: string;
  description: string;
  role: string;
  stack: string[];
  href: string;
  external: boolean;
  featured?: boolean;
  links: ProjectLink[];
};

export type NavLink = {
  id: PageId;
  label: string;
  href: string;
};

export type ProfileFact = {
  label: string;
  value: string;
  href?: string;
  external?: boolean;
};

export type SkillGroup = {
  id: string;
  label: string;
  note: string;
  items: string[];
};

export type FaqLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
  links?: FaqLink[];
};

export type FooterColumn = {
  title: string;
  links: Array<{ label: string; href: string; external?: boolean }>;
};

export const site = {
  name: 'Ace Yash',
  shortName: 'Yash',
  role: 'Developer',
  jobTitle: 'Developer',
  location: 'Ramnagar, Varanasi, India',
  email: 'aceyash-dev@proton.me',
  github: 'https://github.com/aceyash-dev',
  instagram: 'https://www.instagram.com/yash.tgz/',
  instagramHandle: 'yash.tgz',
  intridium: 'https://intridium.com/',
  intridiumHandle: 'yash.tgz',
  aceBase: 'https://ace-base.cc/',
  aceId: 'https://identity.ace-base.cc/',
  aceConsole: 'https://console.ace-base.cc/',
  docs: 'https://docs.ace-base.cc/',
  canonical: 'https://ace.devs.surf/',
  portfolioRepo: 'https://github.com/aceyash-dev/aceyash-dev.github.io'
} as const;

export const navLinks: NavLink[] = [
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'contact', label: 'Contact', href: '#contact' }
];

export const projects: Project[] = [
  {
    id: 'ace-base',
    cover: '/covers/ace-base.webp',
    name: 'The Ace Base',
    category: 'Technology group',
    tagline: 'Independent technology group founded by Ace Yash.',
    description:
      'Builds software, identity services, developer tools and web experiences — the company behind Ace ID, AIDC, the SDK and the CLI.',
    role: 'Founder & CEO',
    stack: ['Identity', 'Developer tools', 'Web experiences'],
    href: site.aceBase,
    external: true,
    featured: true,
    links: [
      { label: 'ace-base.cc', href: site.aceBase, external: true },
      { label: 'Documentation', href: site.docs, external: true }
    ]
  },
  {
    id: 'ace-id',
    cover: '/covers/ace-id.webp',
    name: 'Ace ID',
    category: 'Identity service',
    tagline: 'Your ID, your sign-in.',
    description:
      'The identity service behind sign-in for connected apps: email and password, magic link, social sign-in, OpenID Connect, passkeys, authenticator codes, trusted browsers, sessions, public profiles, webhooks and ID recovery.',
    role: 'Creator & architect',
    stack: ['TypeScript', 'Go', 'Rust', 'OpenID Connect'],
    href: site.aceId,
    external: true,
    links: [
      { label: 'identity.ace-base.cc', href: site.aceId, external: true },
      { label: 'Guide', href: `${site.docs}projects/ace-id`, external: true }
    ]
  },
  {
    id: 'aidc',
    cover: '/covers/ace-id.webp',
    name: 'AIDC',
    category: 'Developer console',
    tagline: 'Manage apps that use Ace ID.',
    description:
      'The web console for apps connected to Ace ID: OAuth and OpenID Connect clients, redirect URLs, credentials, app branding and activity, with a REST API and an MCP server.',
    role: 'Creator & architect',
    stack: ['React', 'Vite', 'OIDC', 'MCP'],
    href: site.aceConsole,
    external: true,
    links: [
      { label: 'console.ace-base.cc', href: site.aceConsole, external: true },
      { label: 'Guide', href: `${site.docs}projects/aidc`, external: true }
    ]
  },
  {
    id: 'ace-id-sdk',
    cover: '/covers/ace-id.webp',
    name: 'Ace ID SDK',
    category: 'Client libraries',
    tagline: 'Add sign-in to your app.',
    description:
      'Official libraries for JavaScript, React, server apps, Python, Go, Rust, Dart, Flutter, PHP, Android and iOS — Authorization Code with PKCE, version 0.2.7.',
    role: 'Creator & maintainer',
    stack: ['TypeScript', 'Python', 'Go', 'Rust', 'Android', 'Swift'],
    href: `${site.docs}projects/ace-id-sdk`,
    external: true,
    links: [
      { label: 'SDK guide', href: `${site.docs}projects/ace-id-sdk`, external: true },
      { label: 'npm ace-id', href: 'https://www.npmjs.com/package/ace-id', external: true },
      { label: 'GitHub', href: 'https://github.com/tab-gl/aid-sdk', external: true }
    ]
  },
  {
    id: 'aid-cli',
    cover: '/covers/ace-id.webp',
    name: 'Ace ID CLI',
    category: 'Command-line tool',
    tagline: 'Work with Ace ID from a terminal.',
    description:
      'One static binary — a Zig shell over the Rust aid-core library — to sign in, manage apps and OAuth clients and connect a local project. Version 2.2.2.',
    role: 'Creator & maintainer',
    stack: ['Zig', 'Rust', 'OAuth 2.0'],
    href: `${site.docs}projects/aid-cli`,
    external: true,
    links: [
      { label: 'CLI guide', href: `${site.docs}projects/aid-cli`, external: true },
      { label: 'Release 2.2.2', href: 'https://github.com/tab-gl/aid-cli/releases/tag/v2.2.2', external: true }
    ]
  }
];

export const idCard = {
  name: 'Ace Yash',
  title: 'Founder & CEO, The Ace Base',
  handle: 'aceyash-dev',
  status: 'Open to work',
  statusColor: '#176b3a',
  avatar: '/me.jpg',
  email: site.email
} as const;

export const profileFacts: ProfileFact[] = [
  { label: 'Based in', value: site.location },
  { label: 'Role', value: 'Founder & CEO · The Ace Base', href: site.aceBase, external: true },
  { label: 'Focus', value: 'Identity · Developer tools · Interfaces' },
  { label: 'Elsewhere', value: site.instagramHandle, href: site.instagram, external: true }
];

export const skillsRail = [
  'JavaScript',
  'TypeScript',
  'React',
  'HTML5',
  'CSS3',
  'Node.js',
  'Tailwind CSS',
  'Vite',
  'Go',
  'Rust',
  'PostgreSQL',
  'Cloudflare Workers',
  'Android SDK'
] as const;

export const skillGroups: SkillGroup[] = [
  {
    id: 'web',
    label: 'Web & Interfaces',
    note: 'Editorial layouts, motion, and accessible web apps.',
    items: [
      'HTML5 & Semantic Markup',
      'CSS3 & Design Systems',
      'JavaScript (ES2024+)',
      'TypeScript',
      'React & Vite',
      'Tailwind CSS',
      'Motion & Lenis',
      'Accessible, reduced-motion UI'
    ]
  },
  {
    id: 'native',
    label: 'Systems & Mobile',
    note: 'Identity backends, CLIs, and native Android software.',
    items: [
      'Node.js',
      'Go (OIDC & APIs)',
      'Rust (CLI tooling)',
      'Native Android SDK',
      'REST & OAuth / OIDC',
      'PostgreSQL & Supabase',
      'Cloudflare Workers'
    ]
  },
  {
    id: 'tools',
    label: 'Tools & Craft',
    note: 'Tools for designing, testing, and shipping fast.',
    items: [
      'Git & GitHub',
      'GitHub Actions CI/CD',
      'Cloudflare & Vercel',
      'Figma',
      'VS Code',
      'Postman',
      'Vitest & Playwright'
    ]
  }
];

export const faqs: FaqItem[] = [
  {
    id: 'who-is-ace-yash',
    question: 'Who is Ace Yash?',
    answer:
      'Ace Yash is a developer based in Ramnagar, Varanasi, India, and the founder and CEO of The Ace Base. He builds web products, native Android software, interfaces, and developer-focused tools, with a bias toward fast, deliberate, accessible interfaces.'
  },
  {
    id: 'what-does-ace-yash-do',
    question: 'What does Ace Yash do?',
    answer:
      'Ace Yash builds web applications and native Android software. He is the founder and CEO of The Ace Base, where he leads product and engineering.'
  },
  {
    id: 'ceo-of-the-ace-base',
    question: 'Who is the CEO of The Ace Base?',
    answer:
      'Ace Yash is the founder and CEO of The Ace Base, the independent technology company behind ace-base.cc. He leads product, engineering, and interface direction there.'
  },
  {
    id: 'what-is-the-ace-base',
    question: 'What is The Ace Base?',
    answer:
      'The Ace Base is an independent technology group. It builds software, identity services, developer tools and web experiences: Ace ID at identity.ace-base.cc, the AIDC console at console.ace-base.cc, the Ace ID SDK and CLI, and the documentation at docs.ace-base.cc.',
    links: [
      { label: 'The Ace Base', href: site.aceBase, external: true },
      { label: 'Documentation', href: site.docs, external: true }
    ]
  },
  {
    id: 'technologies',
    question: 'What technologies does Ace Yash work with?',
    answer:
      'Ace Yash works with JavaScript, TypeScript, React, HTML5, CSS3, Tailwind CSS and Vite on the web; Go, Rust and Node.js on the backend and CLI side; the Android SDK for native Android; PostgreSQL and Supabase for data; and Cloudflare and Vercel for delivery.'
  },
  {
    id: 'projects',
    question: 'What projects has Ace Yash developed?',
    answer:
      'Public work includes The Ace Base, Ace ID, AIDC, the Ace ID SDK and the Ace ID CLI. The Ace Base is his independent technology group; Ace ID is its identity service.',
    links: [
      { label: 'The Ace Base', href: site.aceBase, external: true },
      { label: 'AceID', href: site.aceId, external: true },
      { label: 'AIDC', href: site.aceConsole, external: true }
    ]
  },
  {
    id: 'where-based',
    question: 'Where is Ace Yash based?',
    answer:
      'Ace Yash is based in Ramnagar, Varanasi, Uttar Pradesh, India — about 25.2854° N, 83.0257° E — and works remotely with people anywhere.'
  },
  {
    id: 'what-is-ace-id',
    question: 'What is Ace ID?',
    answer:
      'Ace ID is The Ace Base identity service and OpenID Connect provider at identity.ace-base.cc. It handles email and password, magic link and social sign-in, passkeys, authenticator codes, trusted browsers, sessions, public profiles, webhooks and ID recovery.'
  },
  {
    id: 'contact',
    question: 'How can someone contact Ace Yash?',
    answer:
      'The most direct route is email at aceyash-dev@proton.me. He is also reachable as @aceyash-dev on GitHub, and as yash.tgz on Instagram and Intridium. For anything related to The Ace Base, ace-base.cc is the canonical starting point.',
    links: [
      { label: 'aceyash-dev@proton.me', href: `mailto:${site.email}` },
      { label: 'GitHub', href: site.github, external: true }
    ]
  }
];

export const footerColumns: FooterColumn[] = [
  {
    title: 'Pages',
    links: navLinks.map((link) => ({ label: link.label, href: link.href }))
  },
  {
    title: 'Elsewhere',
    links: [
      { label: 'The Ace Base', href: site.aceBase, external: true },
      { label: 'Documentation', href: site.docs, external: true },
      { label: 'GitHub', href: site.github, external: true },
      { label: 'Instagram', href: site.instagram, external: true },
      { label: 'Intridium', href: site.intridium, external: true }
    ]
  },
  {
    title: 'Direct',
    links: [{ label: site.email, href: `mailto:${site.email}` }]
  }
];
