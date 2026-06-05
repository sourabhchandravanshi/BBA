export interface ProjectType {
  id: string;
  title: string;
  description: string;
  category: 'Education' | 'Policy' | 'Awareness' | 'Community';
  href: string;
}

export interface PartnerLogo {
  name: string;
  svg: string;
}

export interface MemberTier {
  id: string;
  name: string;
  price: string;
  period: string;
  benefits: string[];
  ctaText: string;
  popular?: boolean;
}

export interface CouncilEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  type: 'Summit' | 'Meetup' | 'Webinar' | 'Roundtable';
  attendees: number;
}
