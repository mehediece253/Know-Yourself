import type { ThemeArt } from '@/lib/themes';

/** Delicate light-mode line-art scenes, one per theme. */
export function ThemeArtwork({ variant }: { variant: ThemeArt }) {
  switch (variant) {
    case 'home':
      return (
        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g fill="none" strokeLinecap="round">
            {/* rising career paths */}
            <path d="M-40 88% C 15% 76%, 26% 86%, 38% 64% S 56% 50%, 68% 40% S 86% 28%, 106% 14%"
              stroke="#FF6E40" strokeWidth="2.5" opacity="0.16" className="career-path-line" />
            <path d="M-40 96% C 22% 88%, 34% 78%, 48% 70% S 74% 56%, 92% 42% S 100% 34%, 112% 28%"
              stroke="#FFC13B" strokeWidth="2" opacity="0.18" className="career-path-line" />
            {/* dotted trail with milestone circles */}
            <path d="M8% 78% C 24% 70%, 34% 60%, 48% 52% S 70% 40%, 84% 30%"
              stroke="#1E3D59" strokeWidth="1.6" opacity="0.12" strokeDasharray="2 8" />
          </g>
          <g>
            <circle cx="8%" cy="78%" r="7" fill="#FF6E40" opacity="0.2" />
            <circle cx="48%" cy="52%" r="7" fill="#FFC13B" opacity="0.25" />
            <circle cx="84%" cy="30%" r="7" fill="#1E3D59" opacity="0.15" />
            {/* floating geometric accents */}
            <rect x="78%" y="16%" width="34" height="34" rx="9" fill="none" stroke="#FF6E40" strokeWidth="2" opacity="0.2" transform="rotate(12 80% 18%)" />
            <polygon points="52,0 72,34 32,34" fill="none" stroke="#FFC13B" strokeWidth="2" opacity="0.25" transform="translate(120,110)" />
            <circle cx="88%" cy="60%" r="16" fill="none" stroke="#1E3D59" strokeWidth="2" opacity="0.12" />
            <circle cx="14%" cy="30%" r="10" fill="#FFC13B" opacity="0.2" />
            <rect x="40%" y="80%" width="26" height="26" rx="7" fill="none" stroke="#FF6E40" strokeWidth="2" opacity="0.18" transform="rotate(-14 41% 82%)" />
          </g>
        </svg>
      );

    case 'sports':
      return (
        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          {/* pitch outline: center circle + penalty box, drawn in soft green line-art */}
          <g fill="none" stroke="#10B981" opacity="0.18">
            <circle cx="78%" cy="22%" r="70" strokeWidth="2.5" />
            <line x1="70%" y1="22%" x2="86%" y2="22%" strokeWidth="2" />
            <rect x="2%" y="64%" width="22%" height="34%" rx="4" strokeWidth="2.5" />
            <circle cx="13%" cy="76%" r="5" fill="#10B981" opacity="0.35" stroke="none" />
          </g>
          <g fill="none" strokeLinecap="round" opacity="0.3">
            <path d="M4% 40% Q 18% 30% 30% 40% T 58% 38%" stroke="#FACC15" strokeWidth="2.5" />
            <path d="M10% 52% Q 26% 44% 44% 52% T 78% 50%" stroke="#10B981" strokeWidth="2" />
            {/* motion streaks */}
            <path d="M60% 70% h 60" stroke="#FACC15" strokeWidth="3" />
            <path d="M56% 76% h 40" stroke="#10B981" strokeWidth="3" />
            <path d="M66% 82% h 80" stroke="#FACC15" strokeWidth="3" />
          </g>
          {/* ball */}
          <circle cx="88%" cy="74%" r="12" fill="none" stroke="#065F46" strokeWidth="2.5" opacity="0.4" />
          <path d="M84 74 l4 -4 l4 4 l-4 4 Z" fill="#065F46" opacity="0.35" />
        </svg>
      );

    case 'freelancing':
      return (
        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g fill="none" stroke="#06B6D4" strokeWidth="1.6" opacity="0.22">
            {/* network of client nodes */}
            <line x1="10%" y1="24%" x2="24%" y2="38%" />
            <line x1="24%" y1="38%" x2="16%" y2="56%" />
            <line x1="24%" y1="38%" x2="40%" y2="26%" />
            <line x1="70%" y1="60%" x2="84%" y2="48%" />
            <line x1="84%" y1="48%" x2="92%" y2="64%" />
            <line x1="70%" y1="60%" x2="78%" y2="78%" />
            <line x1="40%" y1="26%" x2="56%" y2="16%" />
          </g>
          <g fill="#06B6D4" opacity="0.3">
            {[[10,24],[24,38],[16,56],[40,26],[56,16],[70,60],[84,48],[92,64],[78,78]].map(([x,y],i)=>(
              <circle key={i} cx={`${x}%`} cy={`${y}%`} r="4.5" />
            ))}
          </g>
          {/* code brackets + cursor */}
          <g fill="none" stroke="#1E40AF" strokeWidth="2.4" strokeLinecap="round" opacity="0.3">
            <path d="M14% 66% l-9 8 l9 8" />
            <path d="M26% 66% l9 8 l-9 8" />
            <path d="M20% 70% l-2 9" />
            <path d="M82% 16% h 26 M82% 24% h 18 M82% 32% h 30" opacity="0.6" stroke="#F59E0B" />
          </g>
          <rect x="87%" y="38%" width="8" height="14" fill="#F59E0B" opacity="0.45" />
        </svg>
      );

    case 'writing':
      return (
        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g fill="none" strokeLinecap="round">
            {/* ink script flows */}
            <path d="M-4% 26% C 16% 18%, 32% 34%, 54% 24% S 86% 14%, 106% 28%" stroke="#EA580C" strokeWidth="2.4" opacity="0.2" />
            <path d="M-4% 38% C 20% 30%, 38% 46%, 60% 34% S 90% 26%, 106% 38%" stroke="#FBBF24" strokeWidth="1.8" opacity="0.25" />
            <path d="M-4% 70% C 14% 62%, 34% 78%, 56% 66% S 84% 56%, 106% 68%" stroke="#EA580C" strokeWidth="1.8" opacity="0.16" />
            {/* ruled notebook lines */}
            <g stroke="#431407" opacity="0.08">
              {Array.from({ length: 8 }).map((_, i) => (
                <line key={i} x1="4%" y1={`${50 + i * 4.5}%`} x2="30%" y2={`${50 + i * 4.5}%`} strokeWidth="1.4" />
              ))}
            </g>
          </g>
          {/* fountain pen nib */}
          <g transform="translate(76%, 60%) rotate(34)" opacity="0.5">
            <path d="M0 0 L16 52 L32 0 L16 12 Z" fill="#FBBF24" />
            <circle cx="16" cy="15" r="3" fill="#431407" />
            <line x1="0" y1="0" x2="32" y2="0" stroke="#431407" strokeWidth="2.4" />
          </g>
          {/* quotation marks */}
          <text x="6%" y="22%" fontSize="90" fill="#FBBF24" opacity="0.28" fontFamily="Georgia, serif">"</text>
          <text x="88%" y="92%" fontSize="90" fill="#EA580C" opacity="0.2" fontFamily="Georgia, serif">"</text>
        </svg>
      );

    case 'business':
      return (
        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g fill="none" strokeLinecap="round">
            {/* growth chart */}
            <path d="M4% 80% L 20% 68% L 36% 74% L 52% 56% L 68% 62% L 84% 38% L 97% 26%"
              stroke="#7C3AED" strokeWidth="3" opacity="0.3" />
            {/* faint grid */}
            <g stroke="#7C3AED" strokeWidth="1" opacity="0.08">
              {[20, 35, 50, 65, 80].map((y) => (
                <line key={y} x1="4%" y1={`${y}%`} x2="96%" y2={`${y}%`} />
              ))}
            </g>
            {/* rising bars */}
            <g fill="#F59E0B" opacity="0.22">
              <rect x="10%" y="72%" width="4%" height="20%" rx="3" />
              <rect x="30%" y="64%" width="4%" height="28%" rx="3" />
              <rect x="50%" y="66%" width="4%" height="26%" rx="3" />
              <rect x="70%" y="54%" width="4%" height="38%" rx="3" />
            </g>
          </g>
          <g fill="#7C3AED" opacity="0.5">
            {[[20,68],[52,56],[84,38]].map(([x,y],i)=>(
              <circle key={i} cx={`${x}%`} cy={`${y}%`} r="5" />
            ))}
          </g>
          <polygon points="84% 20% 92% 24% 84% 30%" fill="#F59E0B" opacity="0.7" transform="translate(-38,-16)" />
          {/* coin stack */}
          <g fill="none" stroke="#F59E0B" strokeWidth="2.4" opacity="0.4">
            <ellipse cx="90%" cy="80%" rx="26" ry="9" />
            <ellipse cx="90%" cy="72%" rx="26" ry="9" />
            <ellipse cx="90%" cy="64%" rx="26" ry="9" />
          </g>
        </svg>
      );

    case 'tech':
      return (
        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g fill="none" stroke="#06B6D4" strokeWidth="1.6" opacity="0.25" strokeLinecap="round">
            {/* circuit traces */}
            <path d="M6% 30% H 20% V 46% H 34%" />
            <path d="M70% 20% H 84% V 38% H 96%" />
            <path d="M10% 74% H 28% V 60% H 44%" />
            <path d="M62% 78% H 80% V 66% H 95%" />
          </g>
          <g fill="#06B6D4" opacity="0.4">
            {[[6,30],[34,46],[70,20],[96,38],[10,74],[44,60],[62,78],[95,66]].map(([x,y],i)=>(
              <circle key={i} cx={`${x}%`} cy={`${y}%`} r="4" />
            ))}
          </g>
          {/* code window */}
          <g opacity="0.35">
            <rect x="40%" y="24%" width="200" height="120" rx="12" fill="#FFFFFF" stroke="#164E63" strokeWidth="2" />
            <circle cx="52%" cy="28%" r="4" fill="#F87171" />
            <circle cx="54%" cy="28%" r="4" fill="#FBBF24" />
            <circle cx="56%" cy="28%" r="4" fill="#34D399" />
            <g stroke="#0D9488" strokeWidth="4" strokeLinecap="round">
              <line x1="42%" y1="36%" x2="48%" y2="36%" />
              <line x1="44%" y1="42%" x2="52%" y2="42%" />
              <line x1="43%" y1="48%" x2="50%" y2="48%" stroke="#F59E0B" />
            </g>
          </g>
        </svg>
      );

    case 'health':
      return (
        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g fill="none" strokeLinecap="round">
            {/* heartbeat lines */}
            <path d="M-2% 40% H 30% L 38% 26% L 50% 58% L 60% 40% H 102%" stroke="#14B8A6" strokeWidth="3" opacity="0.3" />
            <path d="M-2% 70% H 26% L 34% 58% L 44% 82% L 54% 70% H 102%" stroke="#0EA5E9" strokeWidth="2" opacity="0.18" />
            {/* stethoscope curve */}
            <path d="M78% 20% C 88% 24%, 88% 44%, 76% 48% S 62% 60%, 70% 72%" stroke="#134E4A" strokeWidth="2.4" opacity="0.2" />
            <circle cx="71%" cy="78%" r="8" fill="none" stroke="#14B8A6" strokeWidth="2.4" opacity="0.3" />
          </g>
          {/* cross symbols */}
          <g fill="#14B8A6" opacity="0.25">
            <path d="M12% 16% h8 v-8 h8 v8 h8 v8 h-8 v8 h-8 v-8 h-8 Z" transform="translate(-40,30) scale(0.9)" />
            <path d="M20% 84% h7 v-7 h7 v7 h7 v7 h-7 v7 h-7 v-7 h-7 Z" transform="translate(-90,-60) scale(0.8)" />
          </g>
        </svg>
      );

    case 'gov':
      return (
        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g fill="none" strokeLinecap="round">
            {/* monument outline */}
            <g stroke="#475569" strokeWidth="2.4" opacity="0.22">
              <path d="M8% 20% L 16% 12% L 24% 20%" />
              <line x1="10%" y1="24%" x2="10%" y2="46%" />
              <line x1="16%" y1="24%" x2="16%" y2="46%" />
              <line x1="22%" y1="24%" x2="22%" y2="46%" />
              <line x1="6%" y1="50%" x2="26%" y2="50%" />
              <line x1="4%" y1="56%" x2="28%" y2="56%" />
            </g>
            {/* five-pointed star */}
            <polygon
              points="80,4 88,26 110,26 92,40 98,62 80,48 62,62 68,40 50,26 72,26"
              fill="none"
              stroke="#1E3A8A"
              strokeWidth="2.4"
              opacity="0.25"
              transform="translate(500,80) scale(0.7)"
            />
            {/* badge chevrons */}
            <g stroke="#1E3A8A" strokeWidth="2.6" opacity="0.2">
              <path d="M74% 30% l 40 14 l -40 14" fill="none" />
              <path d="M74% 48% l 40 14 l -40 14" fill="none" />
            </g>
          </g>
        </svg>
      );

    case 'arts':
      return (
        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g fill="none" strokeWidth="2.4" opacity="0.28">
            {/* palette rings */}
            <circle cx="10%" cy="30%" r="30" stroke="#DB2777" />
            <circle cx="10%" cy="30%" r="18" stroke="#F472B6" />
            {/* film strip */}
            <g stroke="#831843">
              <rect x="70%" y="14%" width="150" height="70" rx="8" />
              <line x1="74%" y1="14%" x2="74%" y2="84%" strokeWidth="1.6" />
              {Array.from({ length: 5 }).map((_, i) => (
                <rect key={i} x={`calc(70% + 12px)`} y={90 + i * 12} width="18" height="7" rx="2" fill="#DB2777" stroke="none" opacity="0.5" />
              ))}
            </g>
            {/* brush stroke curve */}
            <path d="M8% 74% C 26% 62%, 44% 82%, 62% 68% S 88% 56%, 100% 66%" stroke="#F472B6" strokeWidth="5" opacity="0.25" />
            {/* music notes */}
            <g fill="#DB2777" stroke="none" opacity="0.3">
              <circle cx="88%" cy="60%" r="6" />
              <rect x="88.8%" y="40%" width="3" height="34" rx="1.5" />
              <circle cx="94%" cy="66%" r="6" />
              <rect x="94.8%" y="46%" width="3" height="34" rx="1.5" />
              <line x1="89.4%" y1="42%" x2="95.4%" y2="48%" stroke="#DB2777" strokeWidth="3" />
            </g>
          </g>
        </svg>
      );

    case 'edu':
      return (
        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g fill="none" strokeLinecap="round">
            {/* graduation cap line-art */}
            <g stroke="#D97706" strokeWidth="2.4" opacity="0.28">
              <path d="M8% 26% L 20% 20% L 32% 26% L 20% 32% Z" />
              <path d="M14% 29% V 38% Q 20% 42% 26% 38% V 29%" />
              <line x1="30%" y1="27%" x2="30%" y2="36%" />
              <circle cx="30%" cy="37%" r="2.5" fill="#D97706" />
            </g>
            {/* open book */}
            <g stroke="#F59E0B" strokeWidth="2.2" opacity="0.3">
              <path d="M70% 70% Q 80% 64% 90% 70% V 84% Q 80% 78% 70% 84% Z" />
              <line x1="80%" y1="66%" x2="80%" y2="80%" />
            </g>
            {/* pencil */}
            <g transform="translate(50%, 74%) rotate(-24)" opacity="0.35">
              <rect x="0" y="0" width="90" height="10" rx="2" fill="#FBBF24" />
              <polygon points="90,0 104,5 90,10" fill="#D97706" />
              <rect x="0" y="0" width="12" height="10" rx="2" fill="#EA580C" />
            </g>
            {/* floating letters */}
            <text x="40%" y="30%" fontSize="44" fill="#92400E" opacity="0.14" fontFamily="Georgia, serif" fontStyle="italic">A</text>
            <text x="58%" y="48%" fontSize="36" fill="#D97706" opacity="0.14" fontFamily="Georgia, serif" fontStyle="italic">B</text>
            <text x="26%" y="56%" fontSize="32" fill="#F59E0B" opacity="0.14" fontFamily="Georgia, serif" fontStyle="italic">C</text>
          </g>
        </svg>
      );
  }
}
