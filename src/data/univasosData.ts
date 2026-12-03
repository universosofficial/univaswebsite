export type ProductId = 'watchdog' | 'callme' | 'wws' | 'virtual-human';

export interface ProductItem {
  id: ProductId;
  name: string;
  subsidiaryLabel: string;
  tagline: string;
  launched: string;
  category: string;
  platforms: string[];
  bgColor: string;
  invertColor?: boolean;
  ctaLabel: string;
  mobileCtaLabel: string;
  highlights: string[];
  deepDive: {
    overview: string;
    architecture: string[];
    metrics: { label: string; value: string }[];
    liveUrl?: string;
    primaryAccent: string;
  };
}

export interface ScaleMetric {
  number: string;
  suffix: string;
  unit: string;
  label: string;
}

export interface TechTool {
  id: 'proof-ledger' | 'sherpa-bpe' | 'hmac-bridge' | 'sanctuary-memory' | 'f5-voice' | 'telecom-mesh';
  name: string;
  category: string;
  description: string;
  usedBy: string;
}

export interface OpenRole {
  title: string;
  team: string;
  location: string;
  type: string;
}

export const COMPANY_INFO = {
  brand: 'UnivasOS',
  tagline: 'The operating system of the universe',
  legalName: 'UNIVASOS LTD',
  rcNumber: 'RC 10009582',
  founder: 'Agbama Innocent Caro',
  founderTitle: 'Founder & Director, UNIVASOS LTD',
  headquarters: 'No. 1, Beside Yanga Market, Oleh, Isoko South LGA, Delta State, Nigeria',
  phone: '+234 815 440 3581',
  email: 'info@univasos.com',
  partnershipsEmail: 'partnerships@univasos.com',
  pressEmail: 'press@univasos.com',
  senderId: 'UnivasOS',
};

export const SCALE_METRICS: ScaleMetric[] = [
  {
    number: '4',
    suffix: '',
    unit: 'apps',
    label: 'Watchdog, CallMe, World Wide Security, and Virtual Human',
  },
  {
    number: '1',
    suffix: '',
    unit: 'shared core',
    label: 'built to run across Web, iPhone, Android, and Desktop',
  },
  {
    number: '100',
    suffix: '%',
    unit: 'in-house',
    label: 'designed and built from scratch by UNIVASOS LTD (RC 10009582)',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'watchdog',
    name: 'Watchdog',
    subsidiaryLabel: 'Part of UnivasOS · Safe Buying & Selling',
    tagline: 'Pay people directly—with proof you can trust.',
    launched: 'Available on Web, Android, WhatsApp & Telegram',
    category: 'Safe Deals & Proof',
    platforms: ['Web App', 'Android App', 'WhatsApp', 'Telegram', 'Business Tools'],
    bgColor: '#E8F4FC',
    ctaLabel: 'See Watchdog',
    mobileCtaLabel: 'Explore',
    highlights: [
      'Check who you are dealing with in 60 seconds using a quick face and ID check',
      'Send money straight to their bank with zero holding fees—while locking in your agreement',
      'Get instant updates on WhatsApp and Telegram, and send scam cases straight to World Wide Security',
    ],
    deepDive: {
      overview:
        'Watchdog takes the fear out of buying, selling, and hiring people online. You transfer money directly from bank to bank with no middleman holding your cash, while Watchdog checks real identities and saves locked proof of what both sides promised, paid, and delivered.',
      architecture: [
        'If anyone edits the agreement, both sides must review and approve the new version before moving forward',
        'Every payment receipt, delivery photo, and promise is saved with a tamper-proof timestamp',
        'Works right inside WhatsApp, Telegram, SMS, and 1-click email confirmations',
        'Verified fraud cases can be sent straight to World Wide Security for official follow-up',
      ],
      metrics: [
        { label: 'Holding Fee', value: '0%' },
        { label: 'Quick ID Check', value: '60s' },
        { label: 'Proof Saved', value: '24/7' },
      ],
      liveUrl: 'https://watchdog.univasos.com',
      primaryAccent: '#0E5B8A',
    },
  },
  {
    id: 'callme',
    name: 'CallMe',
    subsidiaryLabel: 'Part of UnivasOS · Hands-Free Phone Finder',
    tagline: 'Say "call me" anywhere in the room—and your phone answers back.',
    launched: 'Works on Android & iPhone · No internet needed',
    category: 'Offline Phone Finder',
    platforms: ['Android', 'iPhone', 'Works 100% Offline'],
    bgColor: '#E3F7EB',
    ctaLabel: 'See CallMe',
    mobileCtaLabel: 'Explore',
    highlights: [
      'Works completely offline with any word or name you pick, in any language',
      'Rings loudly, talks back, and flashes its torch—even when your phone is on Silent',
      'Saves your battery in quiet rooms and stops ringing as soon as you say "stop"',
    ],
    deepDive: {
      overview:
        'CallMe is a 100% free phone finder that works without Wi-Fi, mobile data, or subscriptions. Just call out "call me"—or any custom name you like—and your misplaced phone answers back loudly, vibrates, and flashes its camera light, even under a pillow or on Silent mode.',
      architecture: [
        'Understands any name or phrase you type—in English or any other language',
        'Uses almost zero battery when the room is quiet and never records or uploads your voice',
        'Hears muffled voices under blankets and even offers a clap or whistle backup option',
        'Never interrupts your music and resumes automatically after phone calls',
      ],
      metrics: [
        { label: 'Internet Needed', value: '0%' },
        { label: 'Battery Impact', value: 'Tiny' },
        { label: 'Custom Words', value: 'Any' },
      ],
      primaryAccent: '#047857',
    },
  },
  {
    id: 'wws',
    name: 'World Wide Security',
    subsidiaryLabel: 'Part of UnivasOS · Global Safety Network',
    tagline: 'Your Safety. Everywhere.',
    launched: 'Available on Web, Mac, iPhone & Desktop',
    category: 'Global Safety Coordination',
    platforms: ['Web Portal', 'HQ Desktop App', 'Mac & iPhone', 'Partner Links'],
    bgColor: '#0F2147',
    invertColor: true,
    ctaLabel: 'See WWS',
    mobileCtaLabel: 'Explore',
    highlights: [
      'Organizes verified scam proof from platforms like Watchdog into clear, ready-to-review case folders',
      'Shows honestly which offices are only listed in our directory vs. officially partnered',
      'Tracks every step separately—never confusing sending a report with official officer acceptance',
    ],
    deepDive: {
      overview:
        'World Wide Security (WWS) is a safety coordination bridge designed to help trusted platforms like Watchdog package verified, evidence-backed fraud cases for official security offices—always being 100% honest about which agencies are simply listed in the directory versus officially partnered.',
      architecture: [
        'Prevents fake or petty complaints—only reviewed, proof-backed cases can be escalated',
        'Clearly labels every office across 4 honest tiers: Listed, Verified, Participating, or Integrated',
        'Separates sending a report from official officer confirmation with badge number and case ID',
        'WWS is a coordination bridge—not a police force, emergency dispatch, or court of law',
      ],
      metrics: [
        { label: 'Honest Agency Tiers', value: '4' },
        { label: 'Tracking Timelines', value: '3' },
        { label: 'False Claims', value: '0' },
      ],
      primaryAccent: '#FFFFFF',
    },
  },
  {
    id: 'virtual-human',
    name: 'Virtual Human',
    subsidiaryLabel: 'Part of UnivasOS · Personal AI Companions',
    tagline: 'Kind, private, and always here for you.',
    launched: 'Available on Web, iPhone & Android',
    category: 'Personal AI & Knowledge',
    platforms: ['Web', 'iPhone', 'Android', 'Voice Calls'],
    bgColor: '#F1ECFE',
    ctaLabel: 'See Virtual Human',
    mobileCtaLabel: 'Explore',
    highlights: [
      'Build a private AI friend, mentor, or tutor who remembers your life inside locked chats',
      'Have natural voice calls and receive thoughtful check-ins that respect your sleep hours',
      'Talk to public expert profiles (@names) trained on real books, notes, and creators',
    ],
    deepDive: {
      overview:
        'Virtual Human brings two experiences into one safe space: private AI companions who truly remember your story and speak naturally on voice calls, plus public expert profiles (@names) where you can learn from real authors, mentors, and thinkers.',
      architecture: [
        'Shapes your companion’s personality, humor, warmth, and voice in seconds',
        'Remembers key life events across weeks and months—and follows up like a real friend',
        'Respects quiet nighttime hours so you are never disturbed while sleeping',
        'Strict privacy promise: your private chats stay locked and are never used to train public AI',
      ],
      metrics: [
        { label: 'Privacy Promise', value: '100%' },
        { label: 'Voice Calls', value: 'Live' },
        { label: 'Experience Modes', value: '2' },
      ],
      primaryAccent: '#5B21B6',
    },
  },
];

export const PROPRIETARY_TECH: TechTool[] = [
  {
    id: 'proof-ledger',
    name: 'Deal Lock',
    category: 'Safe agreements & quick ID checks',
    description:
      'Checks real identities in 60 seconds and locks what both people agreed to, so nobody can twist the terms later.',
    usedBy: 'Used in Watchdog',
  },
  {
    id: 'sherpa-bpe',
    name: 'Offline Voice',
    category: 'Listens without internet',
    description:
      'Recognizes any word or name right inside your phone without sending audio anywhere—keeping your voice private and your battery full.',
    usedBy: 'Used in CallMe',
  },
  {
    id: 'hmac-bridge',
    name: 'Safety Bridge',
    category: 'Verified fraud handoff',
    description:
      'Sends confirmed scam cases safely from Watchdog to World Wide Security with locked, tamper-proof proof every step of the way.',
    usedBy: 'Links Watchdog & WWS',
  },
  {
    id: 'sanctuary-memory',
    name: 'Living Memory',
    category: 'Private AI that remembers',
    description:
      'Helps your AI companion remember important moments from your week and year—kept safe inside your own locked private space.',
    usedBy: 'Used in Virtual Human',
  },
  {
    id: 'f5-voice',
    name: 'Natural Voice',
    category: 'Lifelike voice calls',
    description:
      'Turns a short 15-second voice sample into smooth, warm speech for real-time phone calls and voice notes.',
    usedBy: 'Used in Virtual Human & CallMe',
  },
  {
    id: 'telecom-mesh',
    name: 'Verified SMS',
    category: 'Official UnivasOS text alerts',
    description:
      'Delivers official “UnivasOS” login codes, deal receipts, and safety alerts straight across MTN, Airtel, Glo, and T2 networks.',
    usedBy: 'Shared across all apps',
  },
];

export const OPEN_ROLES: OpenRole[] = [
  {
    title: 'Mobile App Builder (iPhone & Android)',
    team: 'CallMe & Virtual Human',
    location: 'Remote / Hybrid · Nigeria & Global',
    type: 'Full-time',
  },
  {
    title: 'Safety & Security Engineer',
    team: 'Watchdog & World Wide Security',
    location: 'Remote / Hybrid · Global',
    type: 'Full-time',
  },
  {
    title: 'AI Voice & Memory Builder',
    team: 'Virtual Human',
    location: 'Remote · Global',
    type: 'Full-time',
  },
  {
    title: 'Global Safety Partnerships Lead',
    team: 'World Wide Security',
    location: 'Lagos / London / Remote',
    type: 'Full-time',
  },
  {
    title: 'Product & Motion Designer',
    team: 'UnivasOS Core Team',
    location: 'Remote · Global',
    type: 'Full-time',
  },
];
