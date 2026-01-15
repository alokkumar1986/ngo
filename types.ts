
export interface Initiative {
  id: string;
  title: string;
  description: string;
  image: string;
  category: 'Education' | 'Health' | 'Sustainability' | 'Women Empowerment';
  impactCount: string;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio: string;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}
