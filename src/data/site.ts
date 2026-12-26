// All of the home page content lives here.

const img = (name: string) => `/images/site/${name}`;

export const site = {
  name: 'Atticus White',
  tagline: 'Software engineer and founder, based in Boston.',
  description:
    'Atticus White is a software engineer and founder in Boston: founding engineer at Robin, co-founder of Rally, and builder of RelayRunner.',
};

export type Social = {
  label: string;
  handle: string;
  icon: 'github' | 'x' | 'linkedin' | 'instagram';
  href: string;
};

export const socials: Social[] = [
  {
    label: 'GitHub',
    handle: '@atticoos',
    icon: 'github',
    href: 'https://github.com/atticoos',
  },
  {
    label: 'X',
    handle: '@atticoos',
    icon: 'x',
    href: 'https://x.com/atticoos',
  },
  {
    label: 'LinkedIn',
    handle: 'in/atticuswhite',
    icon: 'linkedin',
    href: 'https://www.linkedin.com/in/atticuswhite',
  },
  {
    label: 'Instagram',
    handle: '@atticuswashere',
    icon: 'instagram',
    href: 'https://www.instagram.com/atticuswashere/',
  },
];

// Brand chips used inline in the bio.
export const chips = {
  robin: {
    name: 'Robin',
    href: 'https://robinpowered.com',
    logo: img('logo-robin.png'),
    light: '#8e1f54',
    dark: '#f28bb6',
  },
  rally: {
    name: 'Rally',
    href: 'https://rally.space',
    logo: img('logo-rally.png'),
    light: '#4b3fc4',
    dark: '#a99dff',
  },
  relayrunner: {
    name: 'RelayRunner',
    href: 'https://relayrunner.dev',
    logo: img('logo-relayrunner.png'),
    light: '#15803d',
    dark: '#4ade80',
  },
} as const;

export type Work = {
  name: string;
  role?: string;
  when?: string;
  href?: string;
  logo?: string;
  mono?: string;
  tint?: string;
  text: string;
};

export const work: Work[] = [
  {
    name: 'Rally',
    role: 'Co-founder & engineer',
    when: '2023 – 2026',
    href: 'https://rally.space',
    logo: img('logo-rally.png'),
    text: 'Buyer enablement and product demo video tools for sales teams. Wound down in 2026.',
  },
  {
    name: 'Robin',
    role: 'Founding & principal engineer',
    when: 'Since 2014',
    href: 'https://robinpowered.com',
    logo: img('logo-robin.png'),
    text: 'Workplace platform powering thousands of offices. Built room displays, maps, mobile apps and the platform behind them.',
  },
  {
    name: 'One Mighty Roar',
    role: 'Software developer',
    mono: '1MR',
    tint: '#6b4fbb',
    text: 'Boston digital agency building web and mobile products for clients.',
  },
  {
    name: 'Park & Co.',
    mono: 'P&',
    tint: '#2f6f5e',
    text: 'Where I got my start.',
  },
];

export type Visual =
  | {
      kind: 'image';
      src: string;
      darkSrc?: string;
      alt: string;
      position?: string;
    }
  | { kind: 'cronometer' }
  | { kind: 'opendocket' };

export type Project = {
  name: string;
  tag: string;
  href: string;
  text: string;
  visual: Visual;
};

export const projects: Project[] = [
  {
    name: 'RelayRunner',
    tag: 'Open source',
    href: 'https://relayrunner.dev',
    visual: {
      kind: 'image',
      src: img('rr-mac-light.jpg'),
      darkSrc: img('rr-mac-dark.jpg'),
      alt: 'RelayRunner Mac app showing recent CI jobs',
    },
    text: 'One router for every GitHub Actions runner. Jobs go to your laptop, your own machines, your included minutes or a hosted provider, in the order you set.',
  },
  {
    name: 'cronometer-mcp',
    tag: 'Open source',
    href: 'https://cronometer-mcp.dev',
    visual: { kind: 'cronometer' },
    text: 'Connector that lets ChatGPT, Claude and Cursor read and log your Cronometer food diary, macros and biometrics.',
  },
  {
    name: 'OpenDocket',
    tag: 'Coming soon',
    href: 'https://opendocket.ai',
    visual: { kind: 'opendocket' },
    text: "Court cases in human terms: what's happening, why it matters and how it affects you.",
  },
  {
    name: 'The Jeep',
    tag: 'Ongoing',
    href: 'https://www.instagram.com/atticuswashere/',
    visual: {
      kind: 'image',
      src: img('jeep.jpg'),
      alt: 'Illustration of the Jeep build',
    },
    text: 'An off-road build for exploring Canada and New England in four-wheel drive.',
  },
];

export type Product = {
  name: string;
  org: string;
  text: string;
  visual: Visual;
};

// Built by hand, before AI.
export const products: Product[] = [
  {
    name: 'Room displays',
    org: 'Robin',
    visual: {
      kind: 'image',
      src: img('room-display.jpg'),
      alt: 'Robin room display tablet',
    },
    text: "Tablets outside every meeting room. See who's in, book on the spot, and check in from the door.",
  },
  {
    name: 'Status board',
    org: 'Robin',
    visual: {
      kind: 'image',
      src: img('status-board.jpg'),
      alt: 'Robin status board on a wall display',
    },
    text: 'The whole office on one big screen: which rooms and desks are free right now.',
  },
  {
    name: 'Maps',
    org: 'Robin',
    visual: {
      kind: 'image',
      src: img('product-suite.jpg'),
      alt: 'Robin maps across devices',
    },
    text: 'Interactive floor plans for finding people, rooms and desks across web, tablet and wall displays.',
  },
  {
    name: 'Mobile app',
    org: 'Robin',
    visual: {
      kind: 'image',
      src: img('mobile-map.jpg'),
      alt: 'Robin mobile app floor map',
      position: 'top',
    },
    text: 'Book a desk or room from your phone and find your way around the floor.',
  },
  {
    name: 'Video editor',
    org: 'Rally',
    visual: {
      kind: 'image',
      src: img('rally-record.jpg'),
      alt: 'Rally screen recording with camera bubble',
    },
    text: 'Record, trim and annotate product demos, then share them with buyers.',
  },
];
