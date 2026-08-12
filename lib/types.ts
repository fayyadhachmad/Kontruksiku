export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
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
