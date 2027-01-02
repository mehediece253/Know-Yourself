import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Sparkles, ChevronDown, ArrowRight } from 'lucide-react';
import { CATEGORIES, CATEGORY_META, type Category } from '@/lib/supabase';
import { CategoryCardLink, OpportunityList, CategoryIcon } from '@/components/Opportunities';
import { HeroPattern } from '@/components/HeroPattern';
import { CareerGuide, CareerFinder } from '@/components/CareerGuide';
import { BackgroundArt } from '@/components/BackgroundArt';
import { ActivityTicker } from '@/components/ActivityTicker';
import { CategoryWidget } from '@/components/Widgets';
import { AdminGate } from '@/components/AdminGate';
import { AdminPanel } from '@/components/AdminPanel';
import { Logo } from '@/components/Logo';

type Route = { page: 'home' } | { page: 'category'; category: Category } | { page: 'admin' };

function parseRoute(): Route {
  const hash = window.location.hash.replace(/^#\/?/, '');
  if (hash === 'admin') return { page: 'admin' };
  const match = hash.match(/^category\/(.+)$/);
  if (match) {
        const category = CATEGORIES.find((c) => c.toLowerCase() === decodeURIComponent(match[1]).toLowerCase());

    if (category) return { page: 'category', category };
  }
  return { page: 'home' };
}

function CategoryNav({ route }: { route: Route }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener('hashchange', close);
    return () => window.removeEventListener('hashchange', close);
  }, []);
  const label = route.page === 'category' ? CATEGORY_META[route.category].name : 'Categories';
  return (
    <div className="relative hidden md:block">
      <div className="flex items-center gap-2">
        <button
          onClick={() => setOpen((o) => !o)}
          className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-base font-bold transition-all duration-300 ${
            route.page === 'category'
              ? 'bg-[#E43D12] text-white shadow-lg shadow-orange-900/25'
              : 'bg-white text-slate-900 shadow-md shadow-slate-900/10 ring-1 ring-slate-200 hover:ring-[#E43D12]/60 hover:shadow-lg'
          }`}
        >
          {label}
          <ChevronDown className={`h-5 w-5 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
        </button>
      </div>
      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="glass absolute right-0 z-20 mt-2 w-80 overflow-hidden rounded-2xl py-2 shadow-2xl">
            {CATEGORIES.map((c) => {
              const meta = CATEGORY_META[c];
              const active = route.page === 'category' && route.category === c;
              return (
                <a
                  key={c}
                  href={`#/category/${encodeURIComponent(c.toLowerCase())}`}
                  className={`group flex items-center gap-3 px-4 py-2.5 text-sm font-semibold transition ${
                    active ? 'bg-slate-900/5 text-slate-900' : 'text-slate-700 hover:bg-slate-900/5'
                  }`}
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${meta.gradient} text-white shadow-sm transition-transform duration-300 group-hover:scale-110`}
                  >
                    <CategoryIcon name={meta.icon} className="h-4 w-4" />
                  </span>
                  <span className="flex-1">{c}</span>
                  {active && <span className="h-1.5 w-1.5 rounded-full bg-[#E43D12]" />}
                </a>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

function Header({ route, onLogoTap }: { route: Route; onLogoTap: () => void }) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#/" className="transition-transform duration-300 hover:scale-[1.03]">
          <Logo />
        </a>
        <CategoryNav route={route} />
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="mt-24 border-t border-slate-200 bg-white/80 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-8 sm:flex-row">
          <div className="flex flex-col items-center gap-3 sm:items-start">
            <Logo />
            <p className="max-w-xs text-center text-xs leading-relaxed text-slate-500 sm:text-left">
              Listings updated by the site admin. Verify details with organizers before registering.
            </p>
          </div>
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {CATEGORIES.slice(0, 5).map((c) => (
              <a
                key={c}
                href={`#/category/${encodeURIComponent(c.toLowerCase())}`}
                className="text-sm font-semibold text-slate-500 transition hover:text-[#E43D12]"
              >
                {c}
              </a>
            ))}
          </nav>
        </div>
        <div className="mt-10 border-t border-slate-200 pt-6 text-center text-xs text-slate-400">
          Know Yourself — Career Directory for Bangladesh{' '}
          <a
            href="#/admin"
            aria-label="Admin"
            className="text-slate-400 transition-colors hover:text-slate-600"
          >
            ©
          </a>
        </div>
      </div>
    </footer>
  );
}

function Home() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="relative mx-auto max-w-6xl px-4 pb-24 pt-16 text-center sm:px-6 sm:pb-28 sm:pt-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#EFB11D]/50 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#C2620F] shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#EFB11D]" />
            Live listings from across Bangladesh
          </span>
          <h1 className="hero-headline mx-auto mt-8 max-w-4xl text-5xl font-extrabold leading-[1.1] tracking-tight sm:text-7xl">
            Find the career path that fits
            <span className="relative mt-1 block">
              <span className="text-[#881337]">who you are</span>
              <svg
                className="absolute -bottom-5 left-0 h-3 w-full"
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M3 9 C 50 3, 150 3, 197 8" fill="none" stroke="#B45309" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Know Yourself is a curated directory of real, current opportunities across nine career
            fields — with dates, fees and registration details — plus career guides and a
            personality-based finder to help you choose.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#career-finder"
              className="rounded-2xl bg-[#9A2A15] px-8 py-4 text-sm font-bold text-white shadow-xl shadow-orange-950/30 transition-all duration-300 hover:scale-[1.03] hover:bg-[#881337]"
            >
              Find my career match
            </a>
            <a
              href="#explore-categories"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('explore-categories')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="rounded-2xl bg-white px-8 py-4 text-sm font-bold text-slate-800 shadow-md shadow-slate-900/10 ring-1 ring-slate-200 transition hover:ring-[#E43D12]/60"
            >
              Browse opportunities
            </a>
          </div>
          <div className="mx-auto mt-16 grid max-w-3xl grid-cols-3 gap-4">
            {[
              { n: '9', label: 'Career fields' },
              { n: '13+', label: 'Live listings' },
              { n: '4', label: 'Live tools' },
            ].map((s) => (
              <div key={s.label} className="glass-white rounded-2xl px-4 py-5">
                <p className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">{s.n}</p>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-widest text-slate-500">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="explore-categories" className="mx-auto max-w-6xl px-4 pb-4 pt-6 sm:px-6">
        <h2 className="text-center font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Explore by category
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-slate-600">
          Every category has its own signature style, live board of dated opportunities, and career guide.
        </p>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c) => (
            <CategoryCardLink key={c} {...CATEGORY_META[c]} />
          ))}
        </div>
      </section>

      <CareerFinder />

      <section className="mx-auto max-w-6xl px-4 pb-8 sm:px-6">
        <div className="mb-8 flex items-center gap-3">
          <span className="relative flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-red-500" />
          </span>
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Happening soon across all categories
          </h2>
        </div>
        <div className="grid gap-10 lg:grid-cols-2">
          <OpportunityList category="Sports" limit={2} showHeader={false} />
          <OpportunityList category="Freelancing" limit={2} showHeader={false} />
          <OpportunityList category="Technology" limit={2} showHeader={false} />
          <OpportunityList category="Business" limit={2} showHeader={false} />
          <OpportunityList category="Writing" limit={2} showHeader={false} />
          <OpportunityList category="Health" limit={2} showHeader={false} />
        </div>
        <div className="mt-10 text-center">
          <a
            href="#career-finder"
            className="inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-bold text-slate-800 shadow-md shadow-slate-900/10 ring-1 ring-slate-200 transition hover:ring-[#E43D12]/60"
          >
            Not sure where you fit? Take the career finder quiz
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>
    </>
  );
}

function CategoryPage({ category }: { category: Category }) {
  const meta = CATEGORY_META[category];
  return (
    <>
      <section className={`relative overflow-hidden rounded-b-[3rem] bg-gradient-to-br ${meta.hero}`}>
        <HeroPattern variant={meta.heroPattern} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 sm:pb-14 sm:pt-12">
          <a
            href="#/"
            className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-lg font-extrabold text-slate-900 shadow-lg ring-1 ring-black/5 transition-all duration-300 hover:scale-[1.04] hover:shadow-xl hover:ring-[#E43D12]/50"
          >
            <span className="text-xl">&larr;</span>
            All categories
          </a>
          <div className="mt-8 flex items-center gap-6">
            <span
              className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-gradient-to-br ${meta.gradient} text-white shadow-2xl ${meta.glow}`}
            >
              <CategoryIcon name={meta.icon} className="h-9 w-9" />
            </span>
            <div>
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                {category}
              </h1>
              <p className="mt-2 font-semibold text-white/75">{meta.tagline}</p>
            </div>
          </div>
          <p className="mt-6 max-w-2xl leading-relaxed text-white/70">{meta.description}</p>
        </div>
      </section>

      {['Sports', 'Freelancing', 'Writing', 'Business'].includes(category) && (
        <section className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
          <CategoryWidget category={category} />
        </section>
      )}

      {meta.hasGuide && (
        <div className="pt-14">
          <CareerGuide category={category} />
        </div>
      )}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <OpportunityList category={category} />
      </section>
    </>
  );
}

export default function App() {
  const [route, setRoute] = useState<Route>(parseRoute);
  const [isAdminUnlocked, setIsAdminUnlocked] = useState(false);
  const scrollTargetY = useRef(0);

  useEffect(() => {
    const onHashChange = () => {
      // in-page section anchors (e.g. #explore-categories) scroll natively — not routes
      if (window.location.hash && !window.location.hash.startsWith('#/')) return;
      const next = parseRoute();
      if (next.page === 'home') {
        // returning home: queue restoring the exact spot the visitor left
        const saved = window.sessionStorage.getItem('home-scroll-y');
        scrollTargetY.current = saved ? Number(saved) : 0;
        window.sessionStorage.removeItem('home-scroll-y');
      } else {
        // leaving home: remember where we were
        window.sessionStorage.setItem('home-scroll-y', String(window.scrollY));
        scrollTargetY.current = 0;
      }
      setRoute(next);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useLayoutEffect(() => {
    window.scrollTo(0, scrollTargetY.current);
    scrollTargetY.current = 0;
  }, [route]);

  if (route.page === 'admin') {
    return isAdminUnlocked ? (
      <AdminPanel onSignOut={() => (window.location.hash = '#/')} />
    ) : (
      <AdminGate
        onSuccess={() => setIsAdminUnlocked(true)}
        onBack={() => (window.location.hash = '#/')}
      />
    );
  }

  return (
    <div className="min-h-screen text-slate-900">
      <BackgroundArt scene={route.page === 'home' ? { kind: 'home' } : { kind: 'category', category: route.category }} />
      <ActivityTicker />
      <Header route={route} />
      {route.page === 'home' ? <Home /> : <CategoryPage category={route.category} />}
      <Footer />
    </div>
  );
}
