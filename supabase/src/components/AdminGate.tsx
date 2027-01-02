import { useState } from 'react';
import { Loader2, ShieldCheck, ArrowLeft } from 'lucide-react';
import { LogoMark } from '@/components/Logo';

const API_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/admin-api`;

export function AdminGate({ onSuccess, onBack }: { onSuccess: () => void; onBack: () => void }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        onSuccess();
      } else {
        setError('Incorrect password. Please try again.');
      }
    } catch {
      setError('Could not reach the server. Check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-4">
      <div className="absolute -top-32 left-1/2 h-96 w-[700px] -translate-x-1/2 rounded-full bg-[#E43D12]/20 blur-3xl" />
      <div className="absolute -bottom-32 left-1/3 h-96 w-[600px] rounded-full bg-slate-700/20 blur-3xl" />
      <div className="relative w-full max-w-md">
        <button
          onClick={onBack}
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-400 transition hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to site
        </button>
        <div className="glass-dark rounded-3xl p-8 shadow-2xl sm:p-10">
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E43D12] text-white shadow-lg shadow-orange-900/40">
            <ShieldCheck className="h-7 w-7" />
          </div>
          <h1 className="text-center font-display text-2xl font-extrabold tracking-tight text-white">
            Admin Panel
          </h1>
          <p className="mt-2 text-center text-sm leading-relaxed text-slate-400">
            Enter the admin password to manage opportunities and announcements.
          </p>
          <form onSubmit={handleSubmit} className="mt-8 grid gap-4">
            <label className="grid gap-1.5">
              <span className="text-sm font-semibold text-slate-300">Password</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoFocus
                className="rounded-xl border border-slate-600 bg-slate-900/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#EFB11D] focus:outline-none focus:ring-2 focus:ring-[#EFB11D]/25"
                placeholder="Enter admin password"
              />
            </label>
            {error && (
              <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm font-medium text-red-300">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={loading || !password}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#E43D12] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-orange-900/25 transition-all duration-300 hover:scale-[1.02] hover:bg-[#D6536D] disabled:opacity-50"
            >
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              {loading ? 'Checking...' : 'Unlock panel'}
            </button>
          </form>
        </div>
        <div className="mt-6 flex justify-center opacity-60">
          <LogoMark className="h-8 w-8" />
        </div>
      </div>
    </div>
  );
}
