import type { Category } from './supabase';

export type ThemeArt =
  | 'home'
  | 'sports'
  | 'freelancing'
  | 'writing'
  | 'business'
  | 'tech'
  | 'health'
  | 'gov'
  | 'arts'
  | 'edu';

export type Theme = {
  /** page background (light pastel) */
  bg: string;
  /** soft gradient band behind the page hero */
  heroSoft: string;
  /** heading text color */
  text: string;
  /** body text color */
  subtext: string;
  /** primary button gradient */
  btn: string;
  /** primary button text color */
  btnText: string;
  /** small label chip */
  chip: string;
  /** colorful card shadow tint */
  shadow: string;
  /** background line-art variant */
  art: ThemeArt;
};

export const HOME_THEME: Theme = {
  bg: 'bg-[#FAF8F5]',
  heroSoft: 'from-[#FFF3EA] via-[#FAF8F5] to-[#FFF8E1]',
  text: 'text-[#1E3D59]',
  subtext: 'text-[#1E3D59]/70',
  btn: 'from-[#FF6E40] to-[#FFC13B]',
  btnText: 'text-[#7C2D12]',
  chip: 'bg-[#FFF1E6] text-[#C2410C] ring-1 ring-[#FF6E40]/25',
  shadow: 'shadow-[#FF6E40]/20',
  art: 'home',
};

export const THEMES: Record<Category, Theme> = {
  Sports: {
    bg: 'bg-[#F0FDF4]',
    heroSoft: 'from-[#D1FAE5] via-[#ECFDF5] to-[#FEF9C3]',
    text: 'text-[#065F46]',
    subtext: 'text-[#065F46]/75',
    btn: 'from-[#10B981] to-[#FACC15]',
    btnText: 'text-[#064E3B]',
    chip: 'bg-[#D1FAE5] text-[#065F46] ring-1 ring-[#10B981]/30',
    shadow: 'shadow-emerald-500/25',
    art: 'sports',
  },
  Freelancing: {
    bg: 'bg-[#EFF6FF]',
    heroSoft: 'from-[#DBEAFE] via-[#EFF6FF] to-[#CFFAFE]',
    text: 'text-[#1E40AF]',
    subtext: 'text-[#1E40AF]/75',
    btn: 'from-[#06B6D4] to-[#2563EB]',
    btnText: 'text-white',
    chip: 'bg-[#DBEAFE] text-[#1E40AF] ring-1 ring-[#06B6D4]/30',
    shadow: 'shadow-sky-500/25',
    art: 'freelancing',
  },
  Writing: {
    bg: 'bg-[#FFF7ED]',
    heroSoft: 'from-[#FFEDD5] via-[#FFF7ED] to-[#FEF3C7]',
    text: 'text-[#431407]',
    subtext: 'text-[#431407]/75',
    btn: 'from-[#EA580C] to-[#FBBF24]',
    btnText: 'text-[#431407]',
    chip: 'bg-[#FFEDD5] text-[#9A3412] ring-1 ring-[#EA580C]/30',
    shadow: 'shadow-orange-500/25',
    art: 'writing',
  },
  Business: {
    bg: 'bg-[#FAF5FF]',
    heroSoft: 'from-[#F3E8FF] via-[#FAF5FF] to-[#FDF6B2]',
    text: 'text-[#3B0764]',
    subtext: 'text-[#3B0764]/75',
    btn: 'from-[#7C3AED] to-[#A855F7]',
    btnText: 'text-white',
    chip: 'bg-[#F3E8FF] text-[#6B21A8] ring-1 ring-[#7C3AED]/30',
    shadow: 'shadow-purple-500/25',
    art: 'business',
  },
  Technology: {
    bg: 'bg-[#ECFEFF]',
    heroSoft: 'from-[#CFFAFE] via-[#ECFEFF] to-[#CCFBF1]',
    text: 'text-[#164E63]',
    subtext: 'text-[#164E63]/75',
    btn: 'from-[#0891B2] to-[#0D9488]',
    btnText: 'text-white',
    chip: 'bg-[#CFFAFE] text-[#155E75] ring-1 ring-[#06B6D4]/30',
    shadow: 'shadow-cyan-500/25',
    art: 'tech',
  },
  Health: {
    bg: 'bg-[#F0FDFA]',
    heroSoft: 'from-[#CCFBF1] via-[#F0FDFA] to-[#E0F2FE]',
    text: 'text-[#134E4A]',
    subtext: 'text-[#134E4A]/75',
    btn: 'from-[#0D9488] to-[#14B8A6]',
    btnText: 'text-white',
    chip: 'bg-[#CCFBF1] text-[#115E59] ring-1 ring-[#14B8A6]/30',
    shadow: 'shadow-teal-500/25',
    art: 'health',
  },
  'Government & Defense': {
    bg: 'bg-[#F8FAFC]',
    heroSoft: 'from-[#E2E8F0] via-[#F8FAFC] to-[#DBEAFE]',
    text: 'text-[#0F172A]',
    subtext: 'text-[#0F172A]/70',
    btn: 'from-[#1E3A8A] to-[#475569]',
    btnText: 'text-white',
    chip: 'bg-[#E2E8F0] text-[#1E293B] ring-1 ring-[#475569]/30',
    shadow: 'shadow-slate-500/25',
    art: 'gov',
  },
  'Arts & Media': {
    bg: 'bg-[#FDF2F8]',
    heroSoft: 'from-[#FCE7F3] via-[#FDF2F8] to-[#F3E8FF]',
    text: 'text-[#831843]',
    subtext: 'text-[#831843]/75',
    btn: 'from-[#DB2777] to-[#F472B6]',
    btnText: 'text-white',
    chip: 'bg-[#FCE7F3] text-[#BE185D] ring-1 ring-[#DB2777]/30',
    shadow: 'shadow-pink-500/25',
    art: 'arts',
  },
  Education: {
    bg: 'bg-[#FEFCE8]',
    heroSoft: 'from-[#FEF3C7] via-[#FEFCE8] to-[#FFEDD5]',
    text: 'text-[#713F12]',
    subtext: 'text-[#713F12]/75',
    btn: 'from-[#D97706] to-[#F59E0B]',
    btnText: 'text-white',
    chip: 'bg-[#FEF3C7] text-[#92400E] ring-1 ring-[#D97706]/30',
    shadow: 'shadow-amber-500/25',
    art: 'edu',
  },
};
