export interface Project {
  id: string;
  title: string;
  description: string;
  problem: string;
  technologies: string[];
  features: string[];
  link?: string;
  github?: string;
  image?: string;
  architecture?: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string | null;
  current: boolean;
  achievements: string[];
}

export interface Skill {
  name: string;
  category: "frontend" | "backend" | "tools";
  icon?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}
