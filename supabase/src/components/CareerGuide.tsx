import { useEffect, useState } from 'react';
import { Compass, Loader2, RotateCcw, ArrowRight, CheckCircle2, BookOpen } from 'lucide-react';
import { supabase, CATEGORY_META, CATEGORIES, type Category } from '@/lib/supabase';
import { HeroPattern } from '@/components/HeroPattern';

type Question = {
  text: string;
  options: { label: string; scores: Partial<Record<Category, number>> }[];
};

const QUESTIONS: Question[] = [
  {
    text: 'A free Saturday afternoon — what sounds most fun?',
    options: [
      { label: 'Playing or watching a match', scores: { Sports: 3 } },
      { label: 'Building or fixing something on my computer', scores: { Technology: 3, Freelancing: 1 } },
      { label: 'Writing, drawing or making something', scores: { Writing: 2, 'Arts & Media': 2 } },
      { label: 'Planning a small business idea with friends', scores: { Business: 3 } },
    ],
  },
  {
    text: 'People usually come to you for...',
    options: [
      { label: 'Help understanding difficult topics', scores: { Education: 3, Writing: 1 } },
      { label: 'Care and support when things go wrong', scores: { Health: 3 } },
      { label: 'Organising things and taking the lead', scores: { Business: 2, 'Government & Defense': 2 } },
      { label: 'Fixing their phones, laptops or gadgets', scores: { Technology: 3 } },
    ],
  },
  {
    text: 'Which work style suits you best?',
    options: [
      { label: 'A stable job with clear rules and security', scores: { 'Government & Defense': 3, Health: 1 } },
      { label: 'Freedom to work from anywhere, anytime', scores: { Freelancing: 3, Writing: 1 } },
      { label: 'A stage, camera or canvas in front of people', scores: { 'Arts & Media': 3, Sports: 1 } },
      { label: 'Solving hard problems quietly and deeply', scores: { Technology: 2, Education: 2 } },
    ],
  },
  {
    text: 'At school, your favourite subject was...',
    options: [
      { label: 'Physical education or anything outdoors', scores: { Sports: 3 } },
      { label: 'Math or computer studies', scores: { Technology: 3 } },
      { label: 'Biology', scores: { Health: 3 } },
      { label: 'Literature, history or art', scores: { Writing: 2, 'Arts & Media': 2, Education: 1 } },
    ],
  },
  {
    text: 'What would make you proudest in 10 years?',
    options: [
      { label: 'Representing my country or district', scores: { Sports: 3, 'Government & Defense': 1 } },
      { label: 'Running my own company or project', scores: { Business: 3 } },
      { label: 'Work people admire in newspapers or on screen', scores: { 'Arts & Media': 3, Writing: 1 } },
      { label: 'Being an expert people rely on', scores: { Technology: 2, Health: 2, Education: 1 } },
    ],
  },
  {
    text: 'How do you feel about public speaking and exams?',
    options: [
      { label: 'I can handle long exam prep if the reward is secure', scores: { 'Government & Defense': 3, Health: 1 } },
      { label: 'I prefer practical demos over written exams', scores: { Freelancing: 2, Technology: 1, Sports: 1 } },
      { label: 'I love explaining things to a crowd', scores: { Education: 3, 'Arts & Media': 1 } },
      { label: 'I would rather express myself on paper', scores: { Writing: 3 } },
    ],
  },
];

function resultCopy(top: Category, second: Category): string {
  return `Based on your answers, ${top} looks like your strongest direction right now, with ${second} as a close second. This is a starting point, not a verdict — explore both categories below and see which one's live opportunities excite you most.`;
}

export function CareerFinder() {
  const [answers, setAnswers] = useState<number[]>(Array(QUESTIONS.length).fill(-1));
  const [result, setResult] = useState<{ top: Category; second: Category } | null>(null);

  const answer = (qIdx: number, oIdx: number) => {
    setAnswers((prev) => prev.map((a, i) => (i === qIdx ? oIdx : a)));
  };

  const allAnswered = answers.every((a) => a >= 0);

  const calculate = () => {
    const totals: Partial<Record<Category, number>> = {};
    QUESTIONS.forEach((q, qIdx) => {
      const opt = q.options[answers[qIdx]];
      Object.entries(opt.scores).forEach(([cat, score]) => {
        totals[cat as Category] = (totals[cat as Category] ?? 0) + (score ?? 0);
      });
    });
    const ranked = CATEGORIES.filter((c) => totals[c]).sort(
      (a, b) => (totals[b] ?? 0) - (totals[a] ?? 0),
    );
    if (ranked.length >= 2) {
      setResult({ top: ranked[0], second: ranked[1] });
    } else {
      setResult({ top: ranked[0] ?? CATEGORIES[0], second: ranked[1] ?? CATEGORIES[1] });
    }
    window.setTimeout(
      () => document.getElementById('finder-result')?.scrollIntoView({ behavior: 'smooth' }),
      50,
    );
  };

  const reset = () => {
    setAnswers(Array(QUESTIONS.length).fill(-1));
    setResult(null);
  };

  useEffect(() => {
    return () => {
      setResult(null);
    };
  }, []);

  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6" id="career-finder">
      <div className="glass-white overflow-hidden rounded-3xl">
        <div className="relative overflow-hidden bg-gradient-to-r from-[#D6536D] to-[#E43D12] px-6 py-10 sm:px-10">
          <span className="relative inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#FFF3D6] backdrop-blur">
            <Compass className="h-3.5 w-3.5" />
            Career finder
          </span>
          <h2 className="relative mt-4 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            Not sure? Start with <span className="text-[#EFB11D]">what you&apos;re like</span>
          </h2>
          <p className="relative mt-2 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base">
            Answer six quick questions about your personality — not your grades — and we&apos;ll
            point you toward the career categories that match you best.
          </p>
        </div>

        <div className="px-6 py-8 sm:px-10">
          {!result ? (
            <div className="grid gap-8">
              {QUESTIONS.map((q, qIdx) => (
                <fieldset key={qIdx}>
                  <legend className="mb-3 font-display text-sm font-bold text-slate-900 sm:text-base">
                    <span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#EFB11D] text-xs font-black text-[#4A2600]">
                      {qIdx + 1}
                    </span>
                    {q.text}
                  </legend>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {q.options.map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() => answer(qIdx, oIdx)}
                        className={`rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all duration-200 ${
                          answers[qIdx] === oIdx
                            ? 'border-transparent bg-[#E43D12] text-white shadow-md shadow-orange-900/25'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-[#E43D12]/50 hover:bg-[#FFF3D6]/40'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </fieldset>
              ))}

              <div className="flex flex-wrap items-center gap-4 border-t border-slate-200/60 pt-6">
                <button
                  onClick={calculate}
                  disabled={!allAnswered}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#E43D12] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-900/25 transition-all duration-300 hover:scale-[1.02] hover:bg-[#D6536D] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Compass className="h-4 w-4" />
                  Show my match
                </button>
                <p className="text-xs text-slate-400">
                  {answers.filter((a) => a >= 0).length} of {QUESTIONS.length} answered
                </p>
              </div>
            </div>
          ) : (
            <div id="finder-result" className="grid gap-8">
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#D6536D] to-[#E43D12] p-6 shadow-lg shadow-orange-900/20 sm:p-8">
                <div className="relative">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#FFF3D6]">
                    <CheckCircle2 className="h-4 w-4" />
                    Your best match
                  </div>
                  <p className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white">
                    {result.top}
                  </p>
                  <p className="mt-1 text-lg font-bold text-[#EFB11D]">
                    then {result.second}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-white/90">
                    {resultCopy(result.top, result.second)}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {[result.top, result.second].map((cat) => (
                      <a
                        key={cat}
                        href={`#/category/${encodeURIComponent(cat.toLowerCase())}`}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#EFB11D] px-5 py-3 text-sm font-bold text-[#4A2600] shadow-md transition-all duration-300 hover:scale-[1.03] hover:bg-[#FFA2B6]"
                      >
                        Explore {cat}
                        <ArrowRight className="h-4 w-4" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <button
                onClick={reset}
                className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                <RotateCcw className="h-4 w-4" />
                Retake the quiz
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function CareerGuide({ category }: { category: Category }) {
  const [guide, setGuide] = useState<{
    intro: string;
    paths: { name: string; what: string; start: string; earnings: string; growth: string }[];
    skills: string[];
    steps: string[];
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(false);
    const run = async () => {
      const { data, error: fetchError } = await supabase
        .from('career_guides')
        .select('intro, paths, skills, steps')
        .eq('category', category)
        .maybeSingle();
      if (cancelled) return;
      if (fetchError || !data) {
        setError(true);
        setGuide(null);
      } else {
        setGuide(data as NonNullable<typeof guide>);
      }
      setLoading(false);
    };
    run();
    return () => {
      cancelled = true;
    };
  }, [category]);

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="h-64 animate-pulse rounded-3xl bg-slate-200/60" />
      </div>
    );
  }

  if (error || !guide) {
    return null;
  }
  const meta = CATEGORY_META[category];
  return (
    <section className="mx-auto max-w-6xl px-4 pb-4 sm:px-6">
      <div className="glass-white overflow-hidden rounded-3xl">
        <div className={`relative overflow-hidden bg-gradient-to-br ${meta.gradient} px-6 py-10 sm:px-10`}>
          <span className="relative inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white backdrop-blur">
            <BookOpen className="h-3.5 w-3.5" />
            Career guide
          </span>
          <h2 className="relative mt-4 font-display text-2xl font-extrabold tracking-tight text-white drop-shadow-sm sm:text-3xl">
            {category} careers in Bangladesh
          </h2>
          <p className="relative mt-3 max-w-3xl text-sm leading-relaxed text-white/90 sm:text-base">
            {guide.intro}
          </p>
        </div>

        <div className="grid gap-10 px-6 py-8 sm:px-10 lg:grid-cols-3">
          <div className="lg:col-span-2 grid gap-4">
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">
              Popular career paths
            </h3>
            {guide.paths.map((p) => (
              <div
                key={p.name}
                className="rounded-2xl border border-slate-100 bg-slate-50/80 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-lg"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-display font-bold text-slate-900">{p.name}</h4>
                  <span className={`rounded-full bg-gradient-to-r ${meta.gradient} px-3 py-1 text-xs font-bold text-white shadow-sm`}>
                    {p.earnings}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{p.what}</p>
                <div className="mt-3 grid gap-1.5 text-xs text-slate-500 sm:grid-cols-2">
                  <p>
                    <span className="font-bold text-slate-700">How to start: </span>
                    {p.start}
                  </p>
                  <p>
                    <span className="font-bold text-slate-700">Outlook: </span>
                    {p.growth}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid content-start gap-8">
            <div>
              <h3 className="mb-3 text-sm font-bold uppercase tracking-widest text-slate-400">
                Key skills you need
              </h3>
              <ul className="grid gap-2">
                {guide.skills.map((s) => (
                  <li key={s} className="flex items-start gap-2 text-sm text-slate-700">
                    <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${meta.text}`} />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-3 text-sm font-bold uppercase tracking-widest text-slate-400">
                Your first steps
              </h3>
              <ol className="grid gap-2.5">
                {guide.steps.map((s, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${meta.gradient} text-[11px] font-black text-white`}>
                      {i + 1}
                    </span>
                    {s}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
