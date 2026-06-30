import type { NavLink, Service, CaseStudy, Pillar, SocialProofItem, TeamMember, Value } from './types'

export const NAV_LINKS: NavLink[] = [
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Contact', href: '/contact' },
]

export const SOCIAL_PROOF: SocialProofItem[] = [
  { stat: '7+', label: 'Brands Climbing With Us' },
  { stat: 'Millions', label: 'in Ad Spend Guided' },
  { stat: '2018', label: 'On the Shopify Trail Since' },
  { stat: 'Senior-Level', label: 'Hands on Every Account' },
]

export const SERVICES: Service[] = [
  {
    title: 'Paid Media (Meta)',
    tagline: 'Meta Ads Built for Scale, Not Spikes.',
    description:
      'Most agencies chase the quick summit — a spike in ROAS that collapses the moment budgets move. We map the whole terrain first, then build media strategies engineered for a steady, sustainable ascent. Smarter audience architecture, disciplined creative testing, and budget management that climbs with your brand instead of fighting it.',
    included: [
      'Full campaign strategy and structure',
      'Creative briefing and testing frameworks',
      'Weekly optimization and budget management',
      'Monthly performance reporting',
      'Scaling recommendations and roadmap',
    ],
    icon: 'target',
    href: '/services#paid-media',
  },
  {
    title: 'Email & SMS Marketing',
    tagline: 'Retention Systems That Compound.',
    description:
      'Every dollar you spend acquiring a customer is a foothold — retention is how you keep climbing. Our Klaviyo-based email and SMS programs do two things: bring customers back and grow what they spend. We build the flows, manage the campaigns, and optimize continuously so the gains compound, route by route.',
    included: [
      'Flow architecture (welcome, abandoned cart, post-purchase, win-back, and more)',
      'Weekly campaign execution',
      'List health and deliverability management',
      'A/B testing and optimization',
      'Monthly revenue attribution reporting',
    ],
    icon: 'mail',
    href: '/services#email-sms',
  },
  {
    title: 'Conversion Rate Optimization',
    tagline: 'Turn More Traffic Into Customers.',
    description:
      'You\'re already paying to get traffic up the mountain. CRO makes every visitor count for more. We map your funnel, find the spots where momentum slips, and systematically test the footholds that move revenue — tied to results, not guesses.',
    included: [
      'Full funnel audit',
      'Offer and pricing review',
      'Product page and landing page optimization',
      'A/B test design and execution',
      'Revenue impact reporting',
    ],
    icon: 'funnel',
    href: '/services#cro',
  },
]

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'dress-sock',
    label: 'Meta Ads + Email + CRO',
    headline: '144% Revenue Increase for a Dress Sock Brand',
    result: '$90K → $213K in one year via Meta Ads, Email & CRO',
    story:
      'This brand had the product and the audience — they just needed a smarter growth strategy. We built a comprehensive approach combining Facebook ads, email marketing, and conversion rate optimization. Within 12 months, monthly revenue went from $90,000 to $213,000 — a 144% increase.',
    tactics: ['Facebook ad restructure', 'Email flow buildout', 'CRO on product pages'],
    metrics: [
      { value: '144%', label: 'Revenue Increase' },
      { value: '$90K→$213K', label: 'Monthly Revenue' },
      { value: '12', label: 'Months' },
    ],
    unsplashId: '1472214103451-9374bd1c798e',
  },
  {
    id: 'jewelry',
    label: 'Email & SMS',
    headline: '15x ROI With Email Flows for a Jewelry Brand',
    result: 'Built flows from scratch. 25x return on initial investment within 12 months.',
    story:
      'This client had no email program at all. We built it from scratch — a pop-up offer, a welcome flow, an abandoned cart sequence, and a weekly campaign cadence. Within 12 months they saw a 25x return on their initial investment with us.',
    tactics: ['Pop-up offer', 'Welcome series', 'Abandoned cart', 'Weekly campaigns'],
    metrics: [
      { value: '25x', label: 'Return on Investment' },
      { value: '0→Full', label: 'Email Program' },
      { value: '12', label: 'Months' },
    ],
    unsplashId: '1519681393784-d120267933ba',
  },
  {
    id: 'cabinet',
    label: 'Email & SMS',
    headline: 'Cabinet Shop Attributes $26K/Month to Email',
    result: 'Found a major Klaviyo leak. Built advanced 8-email flow. $26K/month in attributed revenue.',
    story:
      'We discovered a major gap in their Klaviyo account — triggered flows for a Floating Shelf product line that were either missing or underperforming. We built an advanced 8-email sequence and within months the client was reporting $26,000 per month in directly attributed revenue.',
    tactics: ['Klaviyo audit', 'Advanced flow buildout', 'Revenue attribution tracking'],
    metrics: [
      { value: '$26K', label: 'Monthly Attributed Revenue' },
      { value: '8', label: 'Email Flow Sequence' },
      { value: '1', label: 'Critical Leak Fixed' },
    ],
    unsplashId: '1500534314209-a157d0e37023',
  },
  {
    id: 'come-follow-me',
    label: 'Meta Ads',
    headline: 'Single Product. Single Season. $160K in New Revenue.',
    result: '$40K → $200K on a single Easter product via focused Meta campaign.',
    story:
      'As part-owners of Come Follow Me FHE, we don\'t just advise — we execute with real skin in the game. We developed and ran a focused Meta Ads campaign for a single Easter product and drove sales from $40,000 to $200,000 in one season.',
    tactics: ['Meta campaign strategy', 'Audience targeting', 'Offer positioning'],
    metrics: [
      { value: '5x', label: 'Revenue Growth' },
      { value: '$40K→$200K', label: 'Season Revenue' },
      { value: '1', label: 'Product Focus' },
    ],
    unsplashId: '1464822759023-fed622ff2c3b',
  },
]

export const PILLARS: Pillar[] = [
  {
    title: "We've Been There",
    body: "We've built and scaled our own brands — not just managed someone else's budget. We know the terrain because we've climbed it ourselves, and that ownership changes every decision we make on your account.",
  },
  {
    title: 'We Know the Route',
    body: "Senior-level operators on every account, every time. We've mapped the path from stalled to scaling across dozens of Shopify brands, so you're never guessing where the next foothold is.",
  },
  {
    title: 'We Stay Focused',
    body: "We don't offer everything — we offer what works. Three services, one goal: your revenue. No scope creep, no distractions, no detours off the route.",
  },
  {
    title: "You'll Always Know Where You Stand",
    body: "Transparent reporting tied to revenue, not vanity metrics. You'll always know what we're doing, why we're doing it, and exactly how far we've climbed together.",
  },
]

export const TEAM_MEMBERS: TeamMember[] = [
  // [TODO: replace Unsplash portrait placeholders with real team photos]
  { name: 'David Love', role: 'Visionary & Integrator', unsplashId: '1507003211169-0a1dd7228f2d' },
  { name: 'Crystal Nelson', role: 'Campaign Manager', unsplashId: '1494790108377-be9c29b29330' },
  { name: 'Melville', role: 'Email & SMS Manager', unsplashId: '1500648767791-00dcc994a43e' },
  { name: 'Hazel', role: 'Meta Media Buyer', unsplashId: '1438761681033-6461ffad8d80' },
]

export const VALUES: Value[] = [
  {
    number: '01',
    title: 'One Team, One Rope',
    body: 'We climb together or not at all. Every person on this team is tied in — to each other and to client outcomes.',
  },
  {
    number: '02',
    title: 'Act Like Owners, Reward Like Owners',
    body: 'We treat every client account like it\'s our own business. Because we\'ve built brands from scratch, we know what\'s at stake.',
  },
  {
    number: '03',
    title: 'Show Up, Follow Through',
    body: 'We do what we say we\'re going to do. Every time. No excuses. This is the foundation everything else is built on.',
  },
  {
    number: '04',
    title: 'Plan the Route',
    body: 'Good execution starts with a clear plan. We think before we act. Strategy before tactics. Map before the climb.',
  },
  {
    number: '05',
    title: 'Continuous Ascent',
    body: 'We never stop improving — our skills, our systems, our results. There is no summit. There is only the next elevation.',
  },
]
