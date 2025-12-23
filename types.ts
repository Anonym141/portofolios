
export type ProjectType = 'coding' | 'design';

export interface Project {
  id: string;
  title: string;
  description: string;
  type: ProjectType;
  techStack?: string[]; // For coding
  url?: string; // For coding
  imageUrl?: string; // For design (base64 or link)
  category?: string; // For design (poster, logo, etc)
  createdAt: number;
}

export interface Skill {
  name: string;
  level: number; // 0-100
  category: 'coding' | 'design';
}
