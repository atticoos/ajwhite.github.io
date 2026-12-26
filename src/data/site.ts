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
    when: '2022 – 2026',
    href: 'https://rally.space',
    logo: img('logo-rally.png'),
    text: 'Buyer enablement and product demo video tools for sales teams. Wound down in 2026.',
  },
  {
    name: 'Robin',
    role: 'Founding & principal engineer',
    when: '2014 – 2022',
    href: 'https://robinpowered.com',
    logo: img('logo-robin.png'),
    text: 'Workplace platform powering thousands of offices. Built room displays, maps, mobile apps and the platform behind them.',
  },
  {
    name: 'Bernie 2016',
    role: 'Volunteer software developer',
    when: '2016',
    logo: img('logo-bernie.png'),
    text: "Built Bernie Messenger, a canvassing app for Bernie Sanders' 2016 presidential campaign.",
  },
  {
    name: 'One Mighty Roar',
    role: 'Software developer',
    when: '2014 – 2016',
    logo: img('logo-onemightyroar.png'),
    text: 'Boston digital agency building web and mobile products for clients.',
  },
  {
    name: 'Park & Co.',
    role: 'Software engineer',
    when: '2012 – 2014',
    logo: img('logo-parkandco.png'),
    text: 'Where I got my real start: a New York digital agency building web applications for clients.',
  },
  {
    name: 'NBC Sports',
    role: 'Freelance contract',
    when: '2011 – 2012',
    logo: img('logo-nbcsports.png'),
    text: 'Built TweetDrive, a live play-prediction game on NBCSports.com during the NFL playoffs, promoted by Lexus, NBC Sports and Twitter.',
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
      src: img('thumb-relayrunner.jpg'),
      alt: 'A CI job routed through RelayRunner to the first free runner',
    },
    text: 'One router for every GitHub Actions runner. Jobs go to your laptop, your own machines, your included minutes or a hosted provider, in the order you set.',
  },
  {
    name: 'cronometer-mcp',
    tag: 'Open source',
    href: 'https://cronometer-mcp.dev',
    visual: {
      kind: 'image',
      src: img('thumb-cronometer.jpg'),
      alt: 'AI chat reply showing macro rings and bars',
    },
    text: 'Connector that lets ChatGPT, Claude and Cursor read and log your Cronometer food diary, macros and biometrics.',
  },
  {
    name: 'OpenDocket',
    tag: 'Coming soon',
    href: 'https://opendocket.ai',
    visual: {
      kind: 'image',
      src: img('thumb-opendocket.jpg'),
      alt: 'Court cases tracked step by step, with rulings and pending steps marked',
    },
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
      src: img('thumb-room-display.jpg'),
      alt: 'Robin room display mounted beside a meeting room door',
    },
    text: "Tablets outside every meeting room. See who's in, book on the spot, and check in from the door.",
  },
  {
    name: 'Status board',
    org: 'Robin',
    visual: {
      kind: 'image',
      src: img('thumb-status-board.jpg'),
      alt: 'Robin status board on a TV cart in the office',
    },
    text: 'The whole office on one big screen: which rooms and desks are free right now.',
  },
  {
    name: 'Maps',
    org: 'Robin',
    visual: {
      kind: 'image',
      src: img('thumb-maps.jpg'),
      alt: 'Robin floor plan with a person marker',
    },
    text: 'Interactive floor plans for finding people, rooms and desks across web, tablet and wall displays.',
  },
  {
    name: 'Mobile app',
    org: 'Robin',
    visual: {
      kind: 'image',
      src: img('thumb-mobile.jpg'),
      alt: 'Robin mobile app floor map',
    },
    text: 'Book a desk or room from your phone and find your way around the floor.',
  },
  {
    name: 'Video editor',
    org: 'Rally',
    visual: {
      kind: 'image',
      src: img('thumb-video-editor.jpg'),
      alt: 'Rally screen recording with a camera bubble and timeline',
    },
    text: 'Record, trim and annotate product demos, then share them with buyers.',
  },
  {
    name: 'Bernie Messenger',
    org: 'Bernie 2016',
    visual: {
      kind: 'image',
      src: img('thumb-bernie.jpg'),
      alt: 'Canvassing chat app on a phone over campaign blue with a red swoosh',
    },
    text: "A canvassing app for Bernie Sanders' 2016 presidential campaign. Organizers and volunteers used it to message likely voters.",
  },
  {
    name: 'TweetDrive',
    org: 'NBC Sports',
    visual: {
      kind: 'image',
      src: img('thumb-tweetdrive.jpg'),
      alt: 'TweetDrive game screen on NBCSports.com, tilted over a football field',
    },
    text: 'Live play predictions on NBCSports.com during the NFL playoffs, a Lexus, NBC Sports and Twitter promotion.',
  },
];
