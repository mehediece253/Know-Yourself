import { useEffect, useState } from 'react';
import { ShieldCheck, LogOut, Plus, Pencil, Trash2, X, Save, Loader2, Megaphone } from 'lucide-react';
import { supabase, CATEGORIES, CATEGORY_META, type Opportunity } from '@/lib/supabase';
import { Logo } from '@/components/Logo';

type Draft = Omit<Opportunity, 'id' | 'created_at'> & { id?: string };

const EMPTY_DRAFT: Draft = {
  category: 'Sports',
  title: '',
  description: '',
  event_date: '',
  location: '',
  entry_fee: 'Free',
  registration_details: '',
  announcement: false,
};

function toInputDate(iso: string): string {
  return iso ? iso.slice(0, 10) : '';
}

export function AdminPanel({ onSignOut }: { onSignOut: () => void }) {
  const [items, setItems] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [message, setMessage] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [filter, setFilter] = useState<'All' | (typeof CATEGORIES)[number]>('All');

  const load = () => {
    setLoading(true);
    supabase
      .from('opportunities')
      .select('*')
      .order('event_date', { ascending: true })
      .then(({ data, error }) => {
        if (data) setItems(data);
        setLoading(false);
      });
  };

  useEffect(load, []);

  const flash = (kind: 'ok' | 'err', text: string) => {
    setMessage({ kind, text });
    window.setTimeout(() => setMessage(null), 4000);
  };

  const handleSave = async () => {
    if (!draft) return;
    if (!draft.title.trim()) return flash('err', 'Please enter a title.');
    if (!draft.event_date) return flash('err', 'Please pick a date.');
    setSaving(true);
    const payload = {
      category: draft.category,
      title: draft.title.trim(),
      description: draft.description.trim(),
      event_date: draft.event_date,
      location: draft.location.trim() || 'Online',
      entry_fee: draft.entry_fee.trim() || 'Free',
      registration_details: draft.registration_details.trim(),
      announcement: draft.announcement,
    };
    const req = draft.id
      ? supabase.from('opportunities').update(payload).eq('id', draft.id)
      : supabase.from('opportunities').insert(payload);
    const { error } = await req;
    setSaving(false);
    if (error) {
      flash('err', 'Could not save. Please try again.');
    } else {
      flash('ok', draft.id ? 'Updated successfully.' : 'Added successfully.');
      setDraft(null);
      load();
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this listing? This cannot be undone.')) return;
    setDeleting(id);
    const { error } = await supabase.from('opportunities').delete().eq('id', id);
    setDeleting(null);
    if (error) {
      flash('err', 'Could not delete. Please try again.');
    } else {
      flash('ok', 'Deleted.');
      setItems((prev) => prev.filter((i) => i.id !== id));
    }
  };

  const shown = filter === 'All' ? items : items.filter((i) => i.category === filter);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-100 via-slate-50 to-slate-100 text-slate-900">
      <header className="glass sticky top-0 z-20 border-x-0 border-t-0">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <Logo />
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-violet-600/10 to-teal-500/10 px-4 py-2 ring-1 ring-violet-500/20 sm:flex">
              <ShieldCheck className="h-4 w-4 text-violet-600" />
              <span className="text-sm font-bold text-slate-700">Admin Panel</span>
            </div>
            <button
              onClick={onSignOut}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/70 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-white"
            >
              <LogOut className="h-4 w-4" />
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        {message && (
          <div
            className={`mb-6 rounded-xl px-4 py-3 text-sm font-semibold ${
              message.kind === 'ok'
                ? 'border border-teal-500/30 bg-teal-500/10 text-teal-800'
                : 'border border-red-200 bg-red-50 text-red-700'
            }`}
          >
            {message.text}
          </div>
        )}

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {(['All', ...CATEGORIES] as const).map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  filter === c
                    ? 'bg-slate-900 text-white shadow-md'
                    : 'border border-slate-300 bg-white/70 text-slate-700 hover:bg-white'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <button
            onClick={() => setDraft({ ...EMPTY_DRAFT })}
            className="inline-flex items-center gap-2 rounded-xl bg-[#E43D12] px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-orange-900/25 transition-all duration-300 hover:scale-[1.03] hover:bg-[#D6536D]"
          >
            <Plus className="h-4 w-4" />
            Add new
          </button>
        </div>

        {loading ? (
          <div className="grid gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-28 animate-pulse rounded-2xl bg-neutral-200" />
            ))}
          </div>
        ) : shown.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-neutral-300 bg-white p-12 text-center text-neutral-500">
            No listings in this category yet. Click "Add new" to create one.
          </div>
        ) : (
          <div className="grid gap-4">
            {shown.map((item) => (
              <div
                key={item.id}
                className="glass flex flex-col gap-4 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl sm:flex-row sm:items-center"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {(() => {
                      const meta = CATEGORY_META[item.category];
                      return (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-slate-100 to-slate-50 px-2.5 py-0.5 text-xs font-bold text-slate-700 ring-1 ring-slate-200">
                          <span className={`h-2 w-2 rounded-full bg-gradient-to-r ${meta?.gradient ?? 'from-slate-400 to-slate-300'}`} />
                          {item.category}
                        </span>
                      );
                    })()}
                    {item.announcement && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800">
                        <Megaphone className="h-3 w-3" />
                        Announcement
                      </span>
                    )}
                    <span className="text-xs text-neutral-500">{toInputDate(item.event_date)}</span>
                  </div>
                  <p className="mt-1.5 truncate font-bold text-neutral-900">{item.title}</p>
                  <p className="truncate text-sm text-neutral-500">
                    {item.location} — {item.entry_fee}
                  </p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button
                    onClick={() =>
                      setDraft({
                        ...item,
                        event_date: toInputDate(item.event_date),
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white/70 px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-white"
                  >
                    <Pencil className="h-4 w-4" />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    disabled={deleting === item.id}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-100 disabled:opacity-50"
                  >
                    {deleting === item.id ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Trash2 className="h-4 w-4" />
                    )}
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {draft && (
        <div className="fixed inset-0 z-30 flex items-end justify-center bg-neutral-900/50 p-0 backdrop-blur-sm sm:items-center sm:p-6">
          <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-3xl sm:p-8">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold text-neutral-900">
                {draft.id ? 'Edit listing' : 'New listing'}
              </h2>
              <button
                onClick={() => setDraft(null)}
                className="rounded-lg p-2 text-neutral-500 transition hover:bg-neutral-100"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid gap-4">
              <label className="grid gap-1.5">
                <span className="text-sm font-semibold text-neutral-700">Category</span>
                <select
                  value={draft.category}
                  onChange={(e) =>
                    setDraft({ ...draft, category: e.target.value as Draft['category'] })
                  }
                  className="rounded-xl border border-slate-300 bg-white/70 px-4 py-2.5 text-sm focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/15"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>

              <label className="grid gap-1.5">
                <span className="text-sm font-semibold text-neutral-700">Title</span>
                <input
                  type="text"
                  value={draft.title}
                  onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                  placeholder="e.g. National Football Team Open Trials"
                  className="rounded-xl border border-slate-300 bg-white/70 px-4 py-2.5 text-sm focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/15"
                />
              </label>

              <label className="grid gap-1.5">
                <span className="text-sm font-semibold text-neutral-700">Description</span>
                <textarea
                  value={draft.description}
                  onChange={(e) => setDraft({ ...draft, description: e.target.value })}
                  rows={3}
                  placeholder="Short summary shown on the card"
                  className="resize-y rounded-xl border border-slate-300 bg-white/70 px-4 py-2.5 text-sm focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/15"
                />
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-1.5">
                  <span className="text-sm font-semibold text-neutral-700">Date</span>
                  <input
                    type="date"
                    value={draft.event_date}
                    onChange={(e) => setDraft({ ...draft, event_date: e.target.value })}
                    className="rounded-xl border border-slate-300 bg-white/70 px-4 py-2.5 text-sm focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/15"
                  />
                </label>
                <label className="grid gap-1.5">
                  <span className="text-sm font-semibold text-neutral-700">Location</span>
                  <input
                    type="text"
                    value={draft.location}
                    onChange={(e) => setDraft({ ...draft, location: e.target.value })}
                    placeholder="e.g. Dhaka or Online"
                    className="rounded-xl border border-slate-300 bg-white/70 px-4 py-2.5 text-sm focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/15"
                  />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-1.5">
                  <span className="text-sm font-semibold text-neutral-700">Entry fee</span>
                  <input
                    type="text"
                    value={draft.entry_fee}
                    onChange={(e) => setDraft({ ...draft, entry_fee: e.target.value })}
                    placeholder="e.g. Free or 500 BDT per team"
                    className="rounded-xl border border-slate-300 bg-white/70 px-4 py-2.5 text-sm focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/15"
                  />
                </label>
                <label className="flex items-center gap-3 self-end rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
                  <input
                    type="checkbox"
                    checked={draft.announcement}
                    onChange={(e) => setDraft({ ...draft, announcement: e.target.checked })}
                    className="h-4 w-4 accent-amber-600"
                  />
                  <span className="text-sm font-semibold text-amber-900">
                    Pin as announcement
                  </span>
                </label>
              </div>

              <label className="grid gap-1.5">
                <span className="text-sm font-semibold text-neutral-700">
                  Registration details
                </span>
                <textarea
                  value={draft.registration_details}
                  onChange={(e) => setDraft({ ...draft, registration_details: e.target.value })}
                  rows={3}
                  placeholder="How to register: contact number, portal link, deadline..."
                  className="resize-y rounded-xl border border-slate-300 bg-white/70 px-4 py-2.5 text-sm focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/15"
                />
              </label>
            </div>

            <div className="mt-8 flex justify-end gap-3">
              <button
                onClick={() => setDraft(null)}
                className="rounded-xl border border-slate-300 bg-white/70 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-white"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-xl bg-[#E43D12] px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-orange-900/25 transition-all duration-300 hover:scale-[1.02] hover:bg-[#D6536D] disabled:opacity-60"
              >
                {saving ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Save className="h-4 w-4" />
                )}
                {saving ? 'Saving...' : 'Save listing'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
