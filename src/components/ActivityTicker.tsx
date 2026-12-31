import { useEffect, useState } from 'react';
import { Radio } from 'lucide-react';
import { supabase, type Opportunity } from '@/lib/supabase';

function formatDate(iso: string): string {
  return new Date(iso + 'T00:00:00').toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
  });
}

export function ActivityTicker() {
  const [items, setItems] = useState<Opportunity[]>([]);

  useEffect(() => {
    supabase
      .from('opportunities')
      .select('*')
      .order('event_date', { ascending: true })
      .then(({ data }) => {
        if (data) setItems(data);
      });
  }, []);

  if (items.length === 0) return null;

  const feed = items.slice(0, 12);
  const strip = (label: string, date: string) =>
    `${label} — ${formatDate(date)}`;

  return (
    <div className="relative overflow-hidden border-b border-slate-200/70 bg-white/85 py-2 backdrop-blur">
      <div className="flex items-center">
        <span className="z-10 flex shrink-0 items-center gap-1.5 bg-white/85 px-4 pr-3 text-[11px] font-bold uppercase tracking-widest text-[#E43D12]">
          <Radio className="h-3.5 w-3.5 animate-pulse" />
          Recent activity
        </span>
        <div className="relative flex-1 overflow-hidden">
          <div className="ticker-track flex w-max gap-10 whitespace-nowrap pl-6">
            {[...feed, ...feed].map((item, i) => (
              <span
                key={`${item.id}-${i}`}
                className="flex items-center gap-2 text-xs font-medium text-slate-600"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#E43D12]" />
                <span className="font-semibold text-slate-900">{item.category}</span>
                <span className="max-w-[280px] truncate">{strip(item.title, item.event_date)}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
