import { Project, Update, MapPin } from './types';

export const featuredProjects: Project[] = [
  {
    id: 'vernon-ave',
    title: 'Vernon Avenue & Highway 100 Interchange Improvements',
    status: 'progress',
    department: 'Public Works',
    category: 'Infrastructure',
    excerpt: 'Major bridge replacement over Hwy 100 and the CP Railroad in partnership with Hennepin County and MnDOT.',
    comments: 142,
    views: '1.2k',
    phase: 3, totalPhases: 4,
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80'
  },
  {
    id: 'budget-2026',
    title: '2026 Budget & Tax Levy',
    status: 'open',
    department: 'Finance',
    category: 'Budget & Finance',
    excerpt: 'The City is considering a $228M budget for 2026, including the proposed $65.5M tax levy.',
    comments: 87,
    views: '3.4k',
    phase: 2, totalPhases: 4,
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80'
  },
  {
    id: 'semap',
    title: 'Safe & Equitable Mobility Action Plan',
    status: 'open',
    department: 'Engineering',
    category: 'Transportation',
    excerpt: 'Comprehensive plan to reduce fatal and serious injury crashes for all road users.',
    comments: 63,
    surveyLabel: 'Survey',
    phase: 2, totalPhases: 4,
    image: 'https://images.unsplash.com/photo-1519003300449-424ad0405076?w=800&q=80'
  }
];

export const allProjects: Project[] = [
  {
    id: 'prospect-knolls',
    title: 'Prospect Knolls Roadway Reconstruction',
    status: 'progress',
    category: 'Infrastructure',
    excerpt: '2026 roadway reconstruction including pavement, utility, and pedestrian improvements.',
    comments: 34, phase: 1, totalPhases: 4,
    image: 'https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=600&q=75'
  },
  {
    id: 'parklawn',
    title: 'Parklawn Court Roadway Reconstruction',
    status: 'progress',
    category: 'Infrastructure',
    excerpt: 'Complete reconstruction of roadway pavement and utility improvements.',
    comments: 18, phase: 1, totalPhases: 4,
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=75'
  },
  {
    id: 'art-center',
    title: 'Edina Art Center \u2014 Southdale Location',
    status: 'info',
    category: 'Community',
    excerpt: 'Moving into the new Southdale Library building. Learn about the transition.',
    comments: 56, phase: 2, totalPhases: 4,
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&q=75'
  },
  {
    id: 'water-treatment',
    title: 'Water Treatment Expansion',
    status: 'open',
    category: 'Utilities',
    excerpt: "Expanding capacity to serve Edina's growing infrastructure needs.",
    comments: 22, phase: 1, totalPhases: 4,
    image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&q=75'
  },
  {
    id: 'railroad',
    title: 'Railroad Crossing Safety & Quiet Zones',
    status: 'info',
    category: 'Transportation',
    excerpt: 'Evaluating improvements and quiet zone designations at crossings.',
    comments: 41, phase: 3, totalPhases: 4,
    image: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=600&q=75'
  },
  {
    id: 'rivian',
    title: 'Rivian at Galleria \u2014 Conditional Use Permit',
    status: 'hearing',
    category: 'Planning & Zoning',
    excerpt: 'CUP application review for Rivian showroom at the Galleria.',
    comments: 28, phase: 2, totalPhases: 4,
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=75'
  }
];

export const updates: Update[] = [
  { id: 'u1', month: 'Jan', day: 13, title: 'Vernon Ave: Noise Wall Planking Delivery', excerpt: 'Installation begins Jan 21 on northbound Hwy 100 onramp. Temporary closures 9am\u20134pm.', tag: 'Infrastructure' },
  { id: 'u2', month: 'Jan', day: 10, title: 'Council Approves Public Safety Resolution', excerpt: 'Affirming commitment to constitutional rights and equal treatment for all residents.', tag: 'City Council' },
  { id: 'u3', month: 'Jan', day: 8, title: 'Community Food Drive for VEAP', excerpt: 'Supporting families experiencing food insecurity through Volunteers Enlisted to Assist People.', tag: 'Community' },
  { id: 'u4', month: 'Jan', day: 6, title: 'Water Meter Replacement Program', excerpt: 'Meters replaced over four years for accurate billing and resource efficiency.', tag: 'Utilities' }
];

export const mapPins: MapPin[] = [
  { id: 'p1', label: 'Vernon Ave & Hwy 100', letter: 'V', color: 'amber', top: '20%', left: '43%' },
  { id: 'p2', label: 'Presidents A & B', letter: 'P', color: 'green', top: '49%', left: '19%' },
  { id: 'p3', label: 'Prospect Knolls', letter: 'K', color: 'green', top: '32%', left: '32%' },
  { id: 'p4', label: 'Southdale Planning', letter: 'S', color: 'blue', top: '72%', left: '63%' },
  { id: 'p5', label: 'Art Center', letter: 'A', color: 'green', top: '41%', left: '72%' },
  { id: 'p6', label: 'Rosland Park', letter: 'R', color: 'blue', top: '59%', left: '27%' },
  { id: 'p7', label: 'Water Treatment', letter: 'W', color: 'green', top: '80%', left: '52%' }
];

export const footerImages: string[] = [
  'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=400&q=70',
  'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=400&q=70',
  'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=400&q=70',
  'https://images.unsplash.com/photo-1494526585095-c41746248156?w=400&q=70',
  'https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=400&q=70',
  'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&q=70'
];

export const heroStats = [
  { value: 247, label: 'Active Projects' },
  { value: 12840, label: 'Members' },
  { value: 3206, label: 'Comments' },
  { value: 18, label: 'Open Feedback' }
];

export const searchSuggestions = ['Parks', 'Street Reconstruction', 'Vernon Ave', 'Budget', 'Zoning'];

export const filterChips = ['All', 'Open for Feedback', 'Infrastructure', 'Parks & Rec', 'Hearings', 'Zoning', 'Budget'];

export const navLinks = [
  { label: 'Projects', href: '#', active: true },
  { label: 'Map', href: '#' },
  { label: 'Updates', href: '#' },
  { label: 'Hearings', href: '#' },
  { label: 'About', href: '#' }
];
