import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY,
);

export type Opportunity = {
  id: string;
  category: Category;
  title: string;
  description: string;
  event_date: string;
  location: string;
  entry_fee: string;
  registration_details: string;
  announcement: boolean;
  created_at: string;
};

export const CATEGORIES = [
  'Sports',
  'Freelancing',
  'Writing',
  'Business',
  'Technology',
  'Health',
  'Government & Defense',
  'Arts & Media',
  'Education',
] as const;

export type Category = (typeof CATEGORIES)[number];

export type CareerPath = {
  name: string;
  what: string;
  start: string;
  earnings: string;
  growth: string;
};

export type CareerGuide = {
  id: string;
  category: Category;
  intro: string;
  paths: CareerPath[];
  skills: string[];
  steps: string[];
};

export type CategoryMeta = {
  name: Category;
  tagline: string;
  description: string;
  icon: string;
  accent: string;
  softBg: string;
  border: string;
  text: string;
  hasGuide: boolean;
  /** Signature visual identity per category */
  hero: string;
  heroPattern: 'stadium' | 'grid' | 'editorial' | 'royal' | 'circuit' | 'pulse' | 'federal' | 'gallery' | 'campus';
  gradient: string;
  badge: string;
  ring: string;
  glow: string;
};

export const CATEGORY_META: Record<Category, CategoryMeta> = {
  Sports: {
    name: 'Sports',
    tagline: 'Trials, tournaments & national selections',
    description:
      'Open trials, district qualifiers, national team selections and championship registrations across Bangladesh — football, cricket, kabaddi, badminton and more.',
    icon: 'Trophy',
    accent: 'bg-emerald-600',
    softBg: 'bg-emerald-50',
    border: 'border-emerald-200',
    text: 'text-emerald-700',
    hasGuide: false,
    hero: 'from-emerald-950 via-emerald-900 to-emerald-700',
    heroPattern: 'stadium',
    gradient: 'from-emerald-500 to-lime-400',
    badge: 'bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/40',
    ring: 'focus:ring-emerald-400',
    glow: 'shadow-emerald-500/30',
  },
  Freelancing: {
    name: 'Freelancing',
    tagline: 'Remote gigs, projects & client work',
    description:
      'Paid freelance projects, agency openings, workshops and marketplaces hiring Bangladeshi talent — design, data work, development and digital services.',
    icon: 'Laptop',
    accent: 'bg-sky-600',
    softBg: 'bg-sky-50',
    border: 'border-sky-200',
    text: 'text-sky-700',
    hasGuide: false,
    hero: 'from-blue-950 via-blue-900 to-sky-700',
    heroPattern: 'grid',
    gradient: 'from-sky-500 to-blue-400',
    badge: 'bg-sky-500/15 text-sky-300 ring-1 ring-sky-400/40',
    ring: 'focus:ring-sky-400',
    glow: 'shadow-sky-500/30',
  },
  Writing: {
    name: 'Writing',
    tagline: 'Columns, contests & content jobs',
    description:
      'Newspaper columnist calls, national story competitions, content writing jobs and publishing opportunities for writers in Bengali and English.',
    icon: 'PenLine',
    accent: 'bg-amber-600',
    softBg: 'bg-amber-50',
    border: 'border-amber-200',
    text: 'text-amber-700',
    hasGuide: false,
    hero: 'from-stone-950 via-amber-950 to-amber-800',
    heroPattern: 'editorial',
    gradient: 'from-amber-500 to-orange-400',
    badge: 'bg-amber-500/15 text-amber-300 ring-1 ring-amber-400/40',
    ring: 'focus:ring-amber-400',
    glow: 'shadow-amber-500/30',
  },
  Business: {
    name: 'Business',
    tagline: 'Pitches, trade fairs & funding',
    description:
      'Startup pitch summits, SME trade fairs, exhibitor registrations, incubation programs and free entrepreneurship courses across the country.',
    icon: 'Briefcase',
    accent: 'bg-rose-600',
    softBg: 'bg-rose-50',
    border: 'border-rose-200',
    text: 'text-rose-700',
    hasGuide: false,
    hero: 'from-purple-950 via-violet-900 to-violet-700',
    heroPattern: 'royal',
    gradient: 'from-violet-500 to-amber-400',
    badge: 'bg-amber-500/15 text-amber-300 ring-1 ring-amber-400/40',
    ring: 'focus:ring-amber-400',
    glow: 'shadow-amber-500/30',
  },
  Technology: {
    name: 'Technology',
    tagline: 'Software, data & IT careers',
    description:
      'One of Bangladesh\'s fastest growing sectors. Software development, IT support, data and AI roles — in local firms, startups and remote global work.',
    icon: 'Cpu',
    accent: 'bg-indigo-600',
    softBg: 'bg-indigo-50',
    border: 'border-indigo-200',
    text: 'text-indigo-700',
    hasGuide: true,
    hero: 'from-slate-950 via-cyan-950 to-teal-800',
    heroPattern: 'circuit',
    gradient: 'from-cyan-400 to-teal-300',
    badge: 'bg-cyan-500/15 text-cyan-300 ring-1 ring-cyan-400/40',
    ring: 'focus:ring-cyan-400',
    glow: 'shadow-cyan-500/30',
  },
  Health: {
    name: 'Health',
    tagline: 'Medicine, nursing & public health',
    description:
      'One of the most respected and stable paths — doctors, nurses and public health workers are needed everywhere, from government hospitals to NGOs.',
    icon: 'HeartPulse',
    accent: 'bg-teal-600',
    softBg: 'bg-teal-50',
    border: 'border-teal-200',
    text: 'text-teal-700',
    hasGuide: true,
    hero: 'from-teal-950 via-teal-900 to-cyan-700',
    heroPattern: 'pulse',
    gradient: 'from-teal-400 to-cyan-300',
    badge: 'bg-teal-500/15 text-teal-300 ring-1 ring-teal-400/40',
    ring: 'focus:ring-teal-400',
    glow: 'shadow-teal-500/30',
  },
  'Government & Defense': {
    name: 'Government & Defense',
    tagline: 'BCS, military & public sector jobs',
    description:
      'The most sought-after careers in Bangladesh: BCS civil service, commissioned officer roles in the armed forces, and bank and public sector positions.',
    icon: 'Landmark',
    accent: 'bg-slate-700',
    softBg: 'bg-slate-100',
    border: 'border-slate-300',
    text: 'text-slate-700',
    hasGuide: true,
    hero: 'from-slate-950 via-slate-900 to-slate-700',
    heroPattern: 'federal',
    gradient: 'from-slate-400 to-slate-200',
    badge: 'bg-slate-500/15 text-slate-300 ring-1 ring-slate-400/40',
    ring: 'focus:ring-slate-400',
    glow: 'shadow-slate-500/30',
  },
  'Arts & Media': {
    name: 'Arts & Media',
    tagline: 'Design, film & content creation',
    description:
      'Graphic design, film and television, acting, music and digital content creation — a fast expanding field as streaming platforms invest in Bangla content.',
    icon: 'Palette',
    accent: 'bg-fuchsia-600',
    softBg: 'bg-fuchsia-50',
    border: 'border-fuchsia-200',
    text: 'text-fuchsia-700',
    hasGuide: true,
    hero: 'from-pink-950 via-fuchsia-900 to-rose-700',
    heroPattern: 'gallery',
    gradient: 'from-fuchsia-500 to-pink-400',
    badge: 'bg-fuchsia-500/15 text-fuchsia-300 ring-1 ring-fuchsia-400/40',
    ring: 'focus:ring-fuchsia-400',
    glow: 'shadow-fuchsia-500/30',
  },
  Education: {
    name: 'Education',
    tagline: 'Teaching, lecturing & edtech',
    description:
      'Teaching shapes every other profession. Schools, colleges, universities, coaching and the booming edtech sector all need qualified educators.',
    icon: 'GraduationCap',
    accent: 'bg-orange-600',
    softBg: 'bg-orange-50',
    border: 'border-orange-200',
    text: 'text-orange-700',
    hasGuide: true,
    hero: 'from-orange-950 via-amber-900 to-orange-700',
    heroPattern: 'campus',
    gradient: 'from-orange-500 to-amber-400',
    badge: 'bg-orange-500/15 text-orange-300 ring-1 ring-orange-400/40',
    ring: 'focus:ring-orange-400',
    glow: 'shadow-orange-500/30',
  },
};
