import type { Category } from '@/lib/supabase';

export type BackgroundScene =
  | { kind: 'home' }
  | { kind: 'category'; category: Category };

const TINTS: Record<Category, string> = {
  Sports: 'bg-emerald-400/10',
  Freelancing: 'bg-sky-400/10',
  Writing: 'bg-amber-400/10',
  Business: 'bg-violet-400/10',
  Technology: 'bg-cyan-400/10',
  Health: 'bg-teal-400/10',
  'Government & Defense': 'bg-slate-400/10',
  'Arts & Media': 'bg-fuchsia-400/10',
  Education: 'bg-orange-400/10',
};

/** Fixed, full-page light background: warm pearl canvas with floating shapes and line-art. */
export function BackgroundArt({ scene }: { scene: BackgroundScene }) {
  const tint = scene.kind === 'category' ? TINTS[scene.category] : 'bg-violet-400/10';
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-gradient-to-b from-[#EBE9E1] to-[#E5E2D8]" aria-hidden="true">
      {/* soft warm glows */}
      <div className="absolute -top-32 left-[8%] h-[420px] w-[420px] rounded-full bg-[#FFA2B6]/25 blur-3xl" />
      <div className="absolute top-[30%] right-[5%] h-[380px] w-[380px] rounded-full bg-[#EFB11D]/20 blur-3xl" />
      <div className="absolute bottom-[-10%] left-[30%] h-[420px] w-[420px] rounded-full bg-[#E43D12]/10 blur-3xl" />
      <div className={`absolute inset-0 ${tint}`} />

      <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
        {/* delicate career-path line art — ink + cobalt */}
        <path
          d="M-40 90% C 15% 78%, 24% 88%, 36% 66% S 54% 50%, 66% 40% S 84% 28%, 106% 12%"
          fill="none"
          stroke="#E43D12"
          strokeWidth="2"
          opacity="0.14"
          className="career-path-line"
        />
        <path
          d="M-40 97% C 20% 90%, 32% 80%, 47% 72% S 72% 58%, 90% 44% S 99% 34%, 112% 28%"
          fill="none"
          stroke="#D6536D"
          strokeWidth="1.4"
          opacity="0.12"
          className="career-path-line"
        />

        {/* floating geometric outlines — muted editorial tones */}
        <g fill="none" strokeWidth="2">
          <circle cx="12%" cy="22%" r="26" stroke="#E43D12" opacity="0.14" />
          <rect x="80%" y="12%" width="44" height="44" rx="10" stroke="#D6536D" opacity="0.14" transform="rotate(14 82% 14%)" />
          <polygon points="70,0 88,30 52,30" stroke="#EFB11D" opacity="0.2" transform="translate(640,120)" />
          <circle cx="88%" cy="62%" r="20" stroke="#FFA2B6" opacity="0.3" />
          <rect x="6%" y="64%" width="36" height="36" rx="8" stroke="#EFB11D" opacity="0.18" transform="rotate(-12 7% 66%)" />
          <polygon points="40,0 60,34 20,34" stroke="#E43D12" opacity="0.1" transform="translate(280,600)" />
          <circle cx="55%" cy="12%" r="14" stroke="#D6536D" opacity="0.16" />
          <rect x="55%" y="78%" width="40" height="40" rx="9" stroke="#EFB11D" opacity="0.14" transform="rotate(10 56% 80%)" />
        </g>

        {/* small filled accents */}
        <circle cx="30%" cy="14%" r="5" fill="#E43D12" opacity="0.22" />
        <circle cx="68%" cy="26%" r="4" fill="#D6536D" opacity="0.22" />
        <circle cx="18%" cy="44%" r="3.5" fill="#EFB11D" opacity="0.3" />
        <circle cx="92%" cy="40%" r="5" fill="#FFA2B6" opacity="0.35" />
        <circle cx="45%" cy="86%" r="4" fill="#E43D12" opacity="0.18" />
        <circle cx="76%" cy="70%" r="3.5" fill="#EFB11D" opacity="0.22" />
      </svg>
    </div>
  );
}
