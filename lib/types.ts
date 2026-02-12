export type ProjectStatus = 'open' | 'progress' | 'info' | 'hearing';

export interface Project {
  id: string;
  title: string;
  status: ProjectStatus;
  department?: string;
  category: string;
  excerpt: string;
  comments: number;
  views?: string;
  surveyLabel?: string;
  phase: number;
  totalPhases: number;
  image: string;
}

export interface Update {
  id: string;
  month: string;
  day: number;
  title: string;
  excerpt: string;
  tag: string;
}

export interface Value {
  icon: string;
  title: string;
  description: string;
}

export interface MapPin {
  id: string;
  label: string;
  letter: string;
  color: 'green' | 'amber' | 'blue';
  top: string;
  left: string;
}
