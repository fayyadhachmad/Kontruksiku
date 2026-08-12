import { LucideIcon } from 'lucide-react';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  image?: string;
  link: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  location: string;
  image: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
}
