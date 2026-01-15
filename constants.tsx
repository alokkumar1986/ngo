
import { Initiative, TeamMember } from './types';

export interface Story {
  id: string;
  name: string;
  title: string;
  quote: string;
  image: string;
  category: string;
}

export const INITIATIVES: Initiative[] = [
  {
    id: '1',
    title: 'Nua Jiban (New Life)',
    description: 'Providing comprehensive healthcare support and nutrition programs for mothers and infants in remote districts.',
    image: 'https://images.unsplash.com/photo-1584515606963-479a99e58a41?auto=format&fit=crop&q=80&w=800',
    category: 'Health',
    impactCount: '50k+ Families'
  },
  {
    id: '2',
    title: 'Shiksha Jyoti',
    description: 'Digital literacy and school infrastructure development for rural children, bridging the urban-rural divide.',
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=800',
    category: 'Education',
    impactCount: '120 Schools'
  },
  {
    id: '3',
    title: 'Green Odisha',
    description: 'Reforestation and sustainable farming workshops for tribal communities to combat climate change effects.',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800',
    category: 'Sustainability',
    impactCount: '1M Trees'
  },
  {
    id: '4',
    title: 'Swayamsiddha',
    description: 'Skill training and micro-finance assistance for women entrepreneurs in handicraft and handloom sectors.',
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=800',
    category: 'Women Empowerment',
    impactCount: '5k Entrepreneurs'
  }
];

export const TEAM: TeamMember[] = [
  {
    name: 'Dr. Sameer Patnaik',
    role: 'Founder & Chairman',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400',
    bio: 'A visionary leader with 20 years of experience in public policy and social welfare.'
  },
  {
    name: 'Ananya Das',
    role: 'Executive Director',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
    bio: 'Former educator passionate about transforming rural schooling through technology.'
  },
  {
    name: 'Rohan Mishra',
    role: 'Head of Sustainability',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400',
    bio: 'Environmental scientist leading our climate resilience initiatives across the coast.'
  },
  {
    name: 'Priya Mohanty',
    role: 'Community Outreach',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400',
    bio: 'Expert in grassroots mobilization and tribal community engagement.'
  }
];

export const STORIES: Story[] = [
  {
    id: 's1',
    name: 'Sunita Majhi',
    title: 'From Weaver to Leader',
    quote: 'Unnata Vision gave me the tools to not just survive, but to lead my village into a new era of prosperity.',
    image: 'https://images.unsplash.com/photo-1489424159676-ff1719200431?auto=format&fit=crop&q=80&w=800',
    category: 'Women Empowerment'
  },
  {
    id: 's2',
    name: 'Rajesh Nayak',
    title: 'The Digital Scholar',
    quote: 'I never thought a computer would reach my village. Now, I am learning to code my own future.',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800',
    category: 'Education'
  }
];
