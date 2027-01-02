import { useEffect, useState } from 'react';
import {
  Trophy,
  Laptop,
  PenLine,
  Briefcase,
  Cpu,
  HeartPulse,
  Landmark,
  Palette,
  GraduationCap,
  CalendarDays,
  MapPin,
  Ticket,
  ClipboardList,
  Megaphone,
  ArrowRight,
  Clock,
  AlertTriangle,
} from 'lucide-react';
import { supabase, type Opportunity, type Category, type CategoryMeta, CATEGORY_META } from '@/lib/supabase';
import { HeroPattern } from '@/components/HeroPattern';

const ICONS: Record<string, typeof Trophy> = {
  Trophy,
  Laptop,
  PenLine,
  Briefcase,
  Cpu,
  HeartPulse,
  Landmark,
  Palette,
  GraduationCap,
};

export function CategoryIcon({ name, className = 'h-5 w-5' }: { name: string; className?: string }) {
  const Icon = ICONS[name] ?? Trophy;
  return <Icon className={className} />;
}

function formatDate(iso: string): string {
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function daysUntil(iso: string): number {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const d = new Date(iso + 'T00:00:00');
  return Math.round((d.getTime() - today.getTime()) / 86_400_000);
}

function DateBadge({ date }: { date: string }) {
  const days = daysUntil(date);
  let tone = 'bg-slate-100 text-slate-600';
  let label = `${days} days away`;
  if (days < 0) {
    tone = 'bg-slate-100 text-slate-400';
    label = 'Date passed';
  } else if (days === 0) {
    tone = 'bg-red-100 text-red-700';
    label = 'Today';
  } else if (days <= 7) {
    tone = 'bg-amber-100 text-amber-800';
    label = `${days} day${days === 1 ? '' : 's'} left`;
  }
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${tone}`}>
      <Clock className="h-3 w-3" />
      {label}
    </span>
  );
}

export function OpportunityCard({ item }: { item: Opportunity }) {
  const meta = CATEGORY_META[item.category];
  return (
    <article className="group glass relative flex flex-col overflow-hidden rounded-2xl p-6 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl">
      <div
        className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${meta.gradient} opacity-70 transition-opacity duration-500 group-hover:opacity-100`}
      />
      <div className="mb-3 flex items-center justify-between gap-3">
        {item.announcement ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wide text-amber-700 ring-1 ring-amber-400/50">
            <Megaphone className="h-3.5 w-3.5" />
            Announcement
          </span>
        ) : (
          <DateBadge date={item.event_date} />
        )}
        <span
          className={`inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br ${meta.gradient} text-white shadow-sm`}
        >
          <CategoryIcon name={meta.icon} className="h-4 w-4" />
        </span>
      </div>

      <h3 className="font-display text-lg font-bold leading-snug text-slate-900 transition-colors group-hover:text-[#E43D12]">
        {item.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{item.description}</p>

      <dl className="mt-4 space-y-2.5 border-t border-slate-200/70 pt-4 text-sm">
        <div className="flex items-start gap-2.5 text-slate-700">
          <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
          <dd className="font-medium">{formatDate(item.event_date)}</dd>
        </div>
        <div className="flex items-start gap-2.5 text-slate-700">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
          <dd className="font-medium">{item.location}</dd>
        </div>
        <div className="flex items-start gap-2.5 text-slate-700">
          <Ticket className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
          <dd className="font-medium">{item.entry_fee}</dd>
        </div>
        {item.registration_details && (
          <div className="flex items-start gap-2.5 text-slate-700">
            <ClipboardList className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
            <dd className="font-medium leading-relaxed">{item.registration_details}</dd>
          </div>
        )}
      </dl>
    </article>
  );
}

export function OpportunityList({
  category,
  limit,
  showHeader = true,
}: {
  category: Category;
  limit?: number;
  showHeader?: boolean;
}) {
  const [items, setItems] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(false);
    supabase
      .from('opportunities')
      .select('*')
      .eq('category', category)
      .order('announcement', { ascending: false })
      .order('event_date', { ascending: true })
      .then(({ data, error: err }) => {
        if (cancelled) return;
        if (err || !data) {
          setError(true);
          setItems([]);
        } else {
          setItems(data);
        }
        setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [category]);

  if (loading) {
    return (
      <div className="grid gap-6 sm:grid-cols-2">
        {Array.from({ length: limit ?? 4 }).map((_, i) => (
          <div key={i} className="h-64 animate-pulse rounded-2xl bg-slate-200/60" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center gap-3 rounded-2xl border border-red-200 bg-red-50 p-6 text-red-700">
        <AlertTriangle className="h-5 w-5 shrink-0" />
        <p className="text-sm font-medium">
          Something went wrong loading these listings. Please refresh the page.
        </p>
      </div>
    );
  }

  const shown = limit ? items.slice(0, limit) : items;

  if (shown.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-10 text-center">
        <p className="font-medium text-slate-600">No live opportunities posted yet.</p>
        <p className="mt-1 text-sm text-slate-500">Check back soon — new listings are added regularly.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {showHeader && (
        <div className="flex items-center gap-3">
          <span className="relative flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-red-500" />
          </span>
          <h2 className="font-display text-xl font-bold tracking-tight text-slate-900">
            Live Opportunities &amp; Trials
          </h2>
        </div>
      )}
      <div className="grid gap-6 sm:grid-cols-2">
        {shown.map((item) => (
          <OpportunityCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

export function CategoryCardLink({
  name,
  tagline,
  description,
  icon,
  gradient,
  glow,
  hero,
  heroPattern,
}: {
  name: string;
  tagline: string;
  description: string;
  icon: string;
  gradient: string;
  glow: string;
  hero: string;
  heroPattern: CategoryMeta['heroPattern'];
  softBg: string;
  border: string;
  text: string;
  accent: string;
  hasGuide: boolean;
}) {
  return (
    <a
      href={`#/category/${encodeURIComponent(name.toLowerCase())}`}
      className={`group glass relative flex flex-col overflow-hidden rounded-3xl p-0 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${glow}`}
    >
      <div className={`relative h-28 overflow-hidden bg-gradient-to-br ${hero}`}>
        <HeroPattern variant={heroPattern} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <div className="absolute bottom-4 left-6 flex items-center gap-3">
          <span
            className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} text-white shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}
          >
            <CategoryIcon name={icon} className="h-5 w-5" />
          </span>
          <div>
            <p className="font-display text-lg font-bold leading-tight text-white">{name}</p>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-white/70">
              {tagline}
            </p>
          </div>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="flex-1 text-sm leading-relaxed text-slate-600">{description}</p>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-slate-900 transition-all duration-300 group-hover:gap-3.5 group-hover:text-[#E43D12]">
          Explore opportunities
          <ArrowRight className="h-4 w-4" />
        </span>
      </div>
    </a>
  );
}
