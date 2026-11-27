export type SocialPlatformId =
  | 'x'
  | 'youtube'
  | 'instagram'
  | 'tiktok'
  | 'facebook'
  | 'email'
  | 'snapchat'
  | 'telegram';

export interface SocialLinkItem {
  id: SocialPlatformId;
  name: string;
  handle: string;
  href: string;
  category: string;
}

export interface DeskOffering {
  index: string;
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  highlights: string[];
  actionLabel: string;
  href?: string;
  featured?: boolean;
  external?: boolean;
  telegramPrefill?: string;
}

export interface AgencyPillar {
  index: string;
  title: string;
  description: string;
  scope: string;
}

export const BLACKSTONEX_URL = 'https://blackstonexlabs.vercel.app/';
export const CONTACT_EMAIL = 'kngjehu@gmail.com';
export const UNIFIED_HANDLE = '@kngjehu';
export const TELEGRAM_HANDLE = '@kngjehuofwallst';
export const TELEGRAM_URL = 'https://t.me/kngjehuofwallst';

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'x',
    name: 'X (Twitter)',
    handle: '@kngjehu',
    href: 'https://x.com/kngjehu',
    category: 'Market Commentary',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    handle: '@kngjehu',
    href: 'https://youtube.com/@kngjehu',
    category: 'Chart Breakdowns',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@kngjehu',
    href: 'https://instagram.com/kngjehu',
    category: 'Lifestyle & Desk',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    handle: '@kngjehu',
    href: 'https://tiktok.com/@kngjehu',
    category: 'Daily Setups',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    handle: '@kngjehu',
    href: 'https://facebook.com/kngjehu',
    category: 'Community',
  },
  {
    id: 'telegram',
    name: 'Telegram',
    handle: '@kngjehuofwallst',
    href: 'https://t.me/kngjehuofwallst',
    category: 'Direct Desk',
  },
  {
    id: 'snapchat',
    name: 'Snapchat',
    handle: '@kngjehu',
    href: 'https://snapchat.com/add/kngjehu',
    category: 'Behind the Scenes',
  },
  {
    id: 'email',
    name: 'Email',
    handle: 'kngjehu@gmail.com',
    href: 'mailto:kngjehu@gmail.com',
    category: 'Private Inquiries',
  },
];

export const DESK_OFFERINGS: DeskOffering[] = [
  {
    index: '01',
    id: 'mentorship-signals',
    title: 'Mentorship & Signals',
    subtitle: 'Wall Street Mystics · Whop',
    summary:
      'Structured institutional price-action mentorship paired with real-time market execution setups, risk calibration, and direct trade reviews.',
    highlights: [
      'Weekly London & New York session market structure briefings',
      'Exact entry, invalidation, and liquidity target parameters',
      'Direct community & private desk access on Whop',
    ],
    actionLabel: 'Join Mentorship',
    href: 'https://wallstreetmystics-store.whop.app/',
    external: true,
    featured: true,
  },
  {
    index: '02',
    id: 'best-forex-broker',
    title: 'Best Forex Broker',
    subtitle: 'Exness Partner Desk',
    summary:
      'Vetted ECN brokerage infrastructure engineered for tight raw spreads, minimal slippage during high-impact sessions, and instant withdrawals.',
    highlights: [
      'Raw institutional spreads from 0.0 pips on major currency pairs',
      'Low-latency execution suited for scalping and intraday models',
      'Direct partner registration through Exness',
    ],
    actionLabel: 'Open Exness',
    href: 'https://www.exness.com/?utm_source=partners&source=app&ex_ol=1&partnerlink_code=cx7tu88cel&track_uid=45dbf078-49e4-44b4-a6f3-498751835cba',
    external: true,
  },
  {
    index: '03',
    id: 'prop-firm-usd',
    title: 'Best Prop Firm (USD) · 75% Off',
    subtitle: 'Funded Trader Markets',
    summary:
      'Preferred USD proprietary trading partner offering institutional scaling plans and an exclusive 75% discount on challenge allocations.',
    highlights: [
      'Exclusive 75% reduction on eligible USD evaluation accounts',
      'Clear drawdown rules with rapid bi-weekly payout processing',
      'Direct referral access via Funded Trader Markets',
    ],
    actionLabel: 'Claim 75% Off',
    href: 'https://fundedtradermarkets.com/ref/kngjehu?campaign=webpage',
    external: true,
  },
  {
    index: '04',
    id: 'prop-firm-ngn',
    title: 'Best Prop Firm (NGN)',
    subtitle: 'NairaProp Funding Portal',
    summary:
      'Accessible proprietary funding infrastructure supporting Naira funding and local settlement rails without foreign-exchange friction.',
    highlights: [
      'Seamless NGN account checkout and direct local bank payouts',
      'Flexible evaluation targets designed for disciplined consistency',
      'Verified referral onboarding on NairaProp',
    ],
    actionLabel: 'Open NairaProp',
    href: 'https://nairaprop.com/auth?ref=USER0B48',
    external: true,
  },
  {
    index: '05',
    id: 'blackstonex-labs',
    title: 'BlackstoneX Labs',
    subtitle: 'Digital Infrastructure & AI Studio',
    summary:
      'Founder-led engineering studio building high-velocity web applications, autonomous AI workflows, and retention-engineered visual media.',
    highlights: [
      'Custom enterprise web systems & sleek conversion architecture',
      'Autonomous AI agents, lead engines & CRM workflow orchestration',
      'Cinematic post-production & high-retention video editing',
    ],
    actionLabel: 'Visit Website',
    href: BLACKSTONEX_URL,
    external: true,
    featured: true,
  },
];

export const BLACKSTONEX_PILLARS: AgencyPillar[] = [
  {
    index: '01',
    title: 'Web Systems & Product Engineering',
    description:
      'Custom React and full-stack digital architectures built for speed, conversion clarity, and unmistakable executive authority.',
    scope: 'Custom Web Apps · SaaS Platforms · Brand Hubs',
  },
  {
    index: '02',
    title: 'Autonomous AI & Workflow Automation',
    description:
      'Bespoke intelligent agents and pipeline integrations that eliminate manual bottlenecks across lead capture and client operations.',
    scope: 'LLM Agents · CRM Sync · Lead Systems',
  },
  {
    index: '03',
    title: 'Cinematic Post-Production',
    description:
      'Precision-paced visual storytelling, motion graphics, and color grading engineered to command attention and elevate brand stature.',
    scope: 'Short-Form · Long-Form · Motion Design',
  },
];
