import { MemberTier, ProjectType, CouncilEvent } from '../types';

export const COUNCIL_INITIATIVES: ProjectType[] = [
  {
    id: 'ini-1',
    title: 'Empire State Web3 Education Hub',
    description: 'Providing free, open-source blockchain curriculums and technical training programs to universities and public high schools across New York state.',
    category: 'Education',
    href: '#education'
  },
  {
    id: 'ini-2',
    title: 'Advocacy & Regulatory Dialogue',
    description: 'Working directly with New York state legislators to design sensible policies, clarify crypto tax codes, and champion sustainable innovation.',
    category: 'Policy',
    href: '#policy'
  },
  {
    id: 'ini-3',
    title: 'New York Builders Hackathon',
    description: 'An annual flagship event gathering over 500+ web3 developers, designers, and students to build on Ethereum, Solana, and multi-chain networks.',
    category: 'Community',
    href: '#hackathon'
  },
  {
    id: 'ini-4',
    title: 'Public Awareness Campaigns',
    description: 'Hosting free community lectures, webinars, and public panel events addressing decentralized identity, security, and smart contract safety.',
    category: 'Awareness',
    href: '#awareness'
  }
];

export const MEMBERSHIP_TIERS: MemberTier[] = [
  {
    id: 'tier-student',
    name: 'Academic & Dev',
    price: 'Free',
    period: 'forever',
    benefits: [
      'Access to developer forums & Discord channels',
      'Invitation to all public lectures & workshops',
      'Priority registration for Council hackathons',
      'Eligibility for student research grants'
    ],
    ctaText: 'Join Academic Track'
  },
  {
    id: 'tier-professional',
    name: 'Individual Professional',
    price: '$120',
    period: 'annual',
    benefits: [
      'Everything in Academic & Dev tier',
      'Invitation to exclusive member-only monthly dinners',
      'Directory listing in the NYBC Professional Registry',
      'Governance voting power on local policy recommendations',
      'Discounted tickets to NYC Blockchain Summit'
    ],
    ctaText: 'Become a Professional Member',
    popular: true
  },
  {
    id: 'tier-enterprise',
    name: 'Enterprise Board Member',
    price: '$2,500',
    period: 'annual',
    benefits: [
      'Everything in Professional Member tier',
      'Logo placed on the marquee & primary NYBC homepage',
      'Seat in the Policy Advocacy Advisory Roundtable',
      'VIP passes (3) to the annual NYC Blockchain Summit',
      'Direct consulting access with policy advisors',
      'Co-authoring credits on white papers'
    ],
    ctaText: 'Apply for Board Seat'
  }
];

export const RECENT_EVENTS: CouncilEvent[] = [
  {
    id: 'ev-1',
    title: 'New York Blockchain Policy Round Table',
    date: 'Jun 18, 2026',
    time: '6:30 PM EDT',
    location: 'Cornell Tech Campus, Roosevelt Island',
    type: 'Roundtable',
    attendees: 120
  },
  {
    id: 'ev-2',
    title: 'Web3 Academy: Zero Knowledge Proofs Workshop',
    date: 'Jul 04, 2026',
    time: '2:00 PM EDT',
    location: 'SOHO Community Hub / Virtual',
    type: 'Webinar',
    attendees: 340
  },
  {
    id: 'ev-3',
    title: 'Empire State Builders Hackathon Kickoff',
    date: 'Aug 14, 2026',
    time: '9:00 AM EDT',
    location: 'Metropolitan Pavilion, NYC',
    type: 'Summit',
    attendees: 550
  },
  {
    id: 'ev-4',
    title: 'Decentralized Finance (DeFi) Security Symposium',
    date: 'Sep 02, 2026',
    time: '6:00 PM EDT',
    location: 'Manhattan Finance District',
    type: 'Meetup',
    attendees: 180
  }
];

export const ADVOCACY_STATISTICS = [
  { label: 'Meetup Members', value: '3,500+' },
  { label: 'Average Event Attendees', value: '175+' },
  { label: 'Email Subscribers', value: '2,500+' },
  { label: '2026 Attendees', value: '3,000+' }
];
