import { useEffect, useMemo, useState } from 'react';
import { supabase, type Opportunity, type Category } from '@/lib/supabase';

function daysUntil(iso: string): number {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((new Date(iso + 'T00:00:00').getTime() - today.getTime()) / 86_400_000);
}

/* ---------------- Sports: next trial countdown + readiness checklist ---------------- */

const CHECKLIST_ITEMS = [
  'Physical fitness training (running, stamina)',
  'Practice the core skill drills for your sport',
  'Valid ID / birth certificate copy ready',
  'Two passport-size photos printed',
  'Registration fee saved and payment method ready',
  'Know the venue and travel plan',
  'Sports gear and kit checked and packed',
];

export function SportsWidget() {
  const [items, setItems] = useState<Opportunity[]>([]);
  const [checked, setChecked] = useState<boolean[]>(() => CHECKLIST_ITEMS.map(() => false));

  useEffect(() => {
    supabase
      .from('opportunities')
      .select('*')
      .eq('category', 'Sports')
      .order('event_date', { ascending: true })
      .then(({ data }) => {
        if (data) setItems(data.filter((d) => daysUntil(d.event_date) >= 0));
      });
  }, []);

  const next = items[0];
  const done = checked.filter(Boolean).length;
  const pct = Math.round((done / CHECKLIST_ITEMS.length) * 100);

  return (
    <div className="glass grid gap-6 rounded-3xl p-6 sm:p-8 lg:grid-cols-2">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-emerald-600">
          Live tool — countdown
        </p>
        <h3 className="mt-2 font-display text-xl font-extrabold text-slate-900">
          Next major trial
        </h3>
        {next ? (
          <>
            <p className="mt-1 text-sm font-semibold text-slate-700">{next.title}</p>
            <div className="mt-4 grid grid-cols-4 gap-2 text-center">
              {(() => {
                const total = Math.max(daysUntil(next.event_date), 0);
                const units = [
                  { v: total, l: 'days' },
                  { v: Math.floor(total / 7), l: 'weeks' },
                  { v: Math.floor(total / 30), l: 'months' },
                  { v: next.event_date ? new Date(next.event_date + 'T00:00:00').getDay() : 0, l: 'wkday' },
                ];
                return units.map((u) => (
                  <div key={u.l} className="rounded-xl bg-slate-900/[0.045] px-2 py-3">
                    <p className="font-display text-2xl font-extrabold text-emerald-600">{u.v}</p>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">{u.l}</p>
                  </div>
                ));
              })()}
            </div>
            <p className="mt-3 text-xs text-slate-500">
              {next.event_date} — {next.location}
            </p>
          </>
        ) : (
          <p className="mt-3 text-sm text-slate-500">
            No upcoming trials right now — check the board below for updates.
          </p>
        )}
      </div>
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-emerald-600">
          Live tool — checklist
        </p>
        <h3 className="mt-2 font-display text-xl font-extrabold text-slate-900">
          Trial readiness checklist
        </h3>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200/70">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-lime-400 transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
        <p className="mt-1.5 text-xs font-semibold text-slate-500">
          {done} of {CHECKLIST_ITEMS.length} ready ({pct}%)
        </p>
        <ul className="mt-3 grid gap-1.5">
          {CHECKLIST_ITEMS.map((label, i) => (
            <li key={label}>
              <label className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm transition hover:bg-emerald-50/60">
                <input
                  type="checkbox"
                  checked={checked[i]}
                  onChange={() =>
                    setChecked((prev) => prev.map((c, j) => (j === i ? !c : c)))
                  }
                  className="h-4 w-4 accent-emerald-600"
                />
                <span className={checked[i] ? 'text-slate-400 line-through' : 'text-slate-700'}>
                  {label}
                </span>
              </label>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ---------------- Freelancing: BDT income & hourly rate calculator ---------------- */

export function FreelancingWidget() {
  const [monthlyIncome, setMonthlyIncome] = useState('40000');
  const [hoursPerWeek, setHoursPerWeek] = useState('25');

  const result = useMemo(() => {
    const income = Math.max(parseFloat(monthlyIncome) || 0, 0);
    const hours = Math.max(parseFloat(hoursPerWeek) || 0, 0);
    const monthlyHours = hours * 4.33;
    const hourly = monthlyHours > 0 ? income / monthlyHours : 0;
    return {
      hourly: Math.round(hourly),
      yearly: Math.round(income * 12),
      weekly: Math.round(income / 4.33),
    };
  }, [monthlyIncome, hoursPerWeek]);

  return (
    <div className="glass rounded-3xl p-6 sm:p-8">
      <p className="text-xs font-bold uppercase tracking-widest text-sky-600">
        Live tool — calculator
      </p>
      <h3 className="mt-2 font-display text-xl font-extrabold text-slate-900">
        BDT Freelance Income &amp; Hourly Rate Calculator
      </h3>
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <div className="grid gap-4">
          <label className="grid gap-1.5">
            <span className="text-sm font-semibold text-slate-700">
              Monthly income (BDT)
            </span>
            <input
              type="number"
              min="0"
              value={monthlyIncome}
              onChange={(e) => setMonthlyIncome(e.target.value)}
              className="rounded-xl border border-slate-300 bg-white/80 px-4 py-2.5 text-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/15"
            />
          </label>
          <label className="grid gap-1.5">
            <span className="text-sm font-semibold text-slate-700">
              Working hours per week
            </span>
            <input
              type="number"
              min="1"
              max="90"
              value={hoursPerWeek}
              onChange={(e) => setHoursPerWeek(e.target.value)}
              className="rounded-xl border border-slate-300 bg-white/80 px-4 py-2.5 text-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/15"
            />
          </label>
        </div>
        <div className="grid content-start gap-3 rounded-2xl bg-sky-50/80 p-5 ring-1 ring-sky-100">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-sky-600">
              Your hourly rate
            </p>
            <p className="font-display text-3xl font-extrabold text-sky-700">
              {result.hourly.toLocaleString('en-US')} ৳
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 border-t border-slate-200 pt-3">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                Per week
              </p>
              <p className="font-display text-lg font-bold text-slate-900">
                {result.weekly.toLocaleString('en-US')} ৳
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                Per year
              </p>
              <p className="font-display text-lg font-bold text-slate-900">
                {result.yearly.toLocaleString('en-US')} ৳
              </p>
            </div>
          </div>
          <p className="text-xs leading-relaxed text-slate-500">
            Tip: local rates often undercut global platforms — compare against the $5–25/hr
            international range when pricing your skills.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Writing: word counter & reading time ---------------- */

export function WritingWidget() {
  const [text, setText] = useState('');
  const stats = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    const sentences = trimmed ? trimmed.split(/[.!?]+/).filter((s) => s.trim()).length : 0;
    return {
      words,
      chars: text.length,
      sentences,
      readMinutes: Math.max(1, Math.round(words / 200)),
    };
  }, [text]);

  return (
    <div className="glass rounded-3xl p-6 sm:p-8">
      <p className="text-xs font-bold uppercase tracking-widest text-amber-600">
        Live tool — counter
      </p>
      <h3 className="mt-2 font-display text-xl font-extrabold text-slate-900">
        Article Word Counter &amp; Reading Time
      </h3>
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={5}
          placeholder="Paste your draft or start typing here..."
          className="resize-y rounded-xl border border-slate-300 bg-white/80 px-4 py-3 text-sm leading-relaxed focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/15"
        />
        <div className="grid grid-cols-2 gap-3">
          {[
            { l: 'Words', v: stats.words },
            { l: 'Characters', v: stats.chars },
            { l: 'Sentences', v: stats.sentences },
            { l: 'Read time', v: `${stats.readMinutes} min` },
          ].map((s) => (
            <div key={s.l} className="rounded-2xl bg-amber-50/80 p-4 text-center ring-1 ring-amber-100">
              <p className="font-display text-2xl font-extrabold text-amber-600">{s.v}</p>
              <p className="mt-0.5 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                {s.l}
              </p>
            </div>
          ))}
          <p className="col-span-2 text-xs leading-relaxed text-slate-500">
            Most newspaper columns run 400–700 words; blog posts perform best around 1,000–1,500.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Business: startup profit & budget estimator ---------------- */

export function BusinessWidget() {
  const [revenue, setRevenue] = useState('150000');
  const [costs, setCosts] = useState('90000');
  const [growth, setGrowth] = useState('10');

  const result = useMemo(() => {
    const rev = Math.max(parseFloat(revenue) || 0, 0);
    const cost = Math.max(parseFloat(costs) || 0, 0);
    const g = Math.max(parseFloat(growth) || 0, 0) / 100;
    const monthlyProfit = rev - cost;
    const margin = rev > 0 ? (monthlyProfit / rev) * 100 : 0;
    const months = Array.from({ length: 6 }, (_, i) => ({
      m: i + 1,
      profit: monthlyProfit * Math.pow(1 + g, i),
    }));
    return {
      monthlyProfit: Math.round(monthlyProfit),
      margin: Math.round(margin * 10) / 10,
      sixMonth: Math.round(months.reduce((a, b) => a + b.profit, 0)),
      months,
    };
  }, [revenue, costs, growth]);

  const maxAbs = Math.max(...result.months.map((m) => Math.abs(m.profit)), 1);

  return (
    <div className="glass rounded-3xl p-6 sm:p-8">
      <p className="text-xs font-bold uppercase tracking-widest text-violet-600">
        Live tool — estimator
      </p>
      <h3 className="mt-2 font-display text-xl font-extrabold text-slate-900">
        Startup Profit &amp; Budget Estimator
      </h3>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="grid gap-4">
          <label className="grid gap-1.5">
            <span className="text-sm font-semibold text-slate-700">Monthly revenue (BDT)</span>
            <input
              type="number"
              min="0"
              value={revenue}
              onChange={(e) => setRevenue(e.target.value)}
              className="rounded-xl border border-slate-300 bg-white/80 px-4 py-2.5 text-sm focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/15"
            />
          </label>
          <label className="grid gap-1.5">
            <span className="text-sm font-semibold text-slate-700">Monthly costs (BDT)</span>
            <input
              type="number"
              min="0"
              value={costs}
              onChange={(e) => setCosts(e.target.value)}
              className="rounded-xl border border-slate-300 bg-white/80 px-4 py-2.5 text-sm focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/15"
            />
          </label>
          <label className="grid gap-1.5">
            <span className="text-sm font-semibold text-slate-700">
              Expected monthly growth (%)
            </span>
            <input
              type="number"
              value={growth}
              onChange={(e) => setGrowth(e.target.value)}
              className="rounded-xl border border-slate-300 bg-white/80 px-4 py-2.5 text-sm focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/15"
            />
          </label>
        </div>
        <div className="grid content-start gap-3 rounded-2xl bg-violet-50/80 p-5 ring-1 ring-violet-100">
          <div className="grid grid-cols-3 gap-2 text-center">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                Profit/mo
              </p>
              <p
                className={`font-display text-lg font-extrabold ${
                  result.monthlyProfit >= 0 ? 'text-emerald-600' : 'text-red-500'
                }`}
              >
                {result.monthlyProfit.toLocaleString('en-US')} ৳
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                Margin
              </p>
              <p className="font-display text-lg font-extrabold text-amber-600">
                {result.margin}%
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                6-mo total
              </p>
              <p className="font-display text-lg font-extrabold text-violet-600">
                {result.sixMonth.toLocaleString('en-US')} ৳
              </p>
            </div>
          </div>
          <div className="mt-1 flex h-28 items-end gap-2 border-t border-slate-200 pt-3">
            {result.months.map((m) => (
              <div key={m.m} className="flex flex-1 flex-col items-center gap-1">
                <div className="flex h-20 w-full items-end">
                  <div
                    className={`w-full rounded-t-md transition-all duration-500 ${
                      m.profit >= 0
                        ? 'bg-[#D6536D]'
                        : 'bg-red-500/80'
                    }`}
                    style={{ height: `${Math.max((Math.abs(m.profit) / maxAbs) * 100, 4)}%` }}
                    title={`Month ${m.m}: ${Math.round(m.profit).toLocaleString('en-US')} ৳`}
                  />
                </div>
                <span className="text-[10px] font-semibold text-slate-500">M{m.m}</span>
              </div>
            ))}
          </div>
          <p className="text-xs leading-relaxed text-slate-500">
            Projection with your growth rate compounding monthly. A healthy early margin is
            usually 15–30%.
          </p>
        </div>
      </div>
    </div>
  );
}

export function CategoryWidget({ category }: { category: Category }) {
  switch (category) {
    case 'Sports':
      return <SportsWidget />;
    case 'Freelancing':
      return <FreelancingWidget />;
    case 'Writing':
      return <WritingWidget />;
    case 'Business':
      return <BusinessWidget />;
    default:
      return null;
  }
}
