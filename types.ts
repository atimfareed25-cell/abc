
export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface Service {
  title: string;
  description: string;
  icon: string;
}

export interface Project {
  name: string;
  industry: string;
  description: string;
  imageUrl: string;
  tags: string[];
}
