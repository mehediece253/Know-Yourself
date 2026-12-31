import type { CategoryMeta } from '@/lib/supabase';

export function HeroPattern({ variant }: { variant: CategoryMeta['heroPattern'] }) {
  switch (variant) {
    case 'stadium':
      return (
        <svg className="absolute inset-0 h-full w-full opacity-30" preserveAspectRatio="none">
          <defs>
            <pattern id="stadium-lights" width="90" height="90" patternUnits="userSpaceOnUse">
              <circle cx="45" cy="45" r="3" fill="white" opacity="0.7" />
              <circle cx="45" cy="45" r="12" stroke="white" strokeWidth="1" fill="none" opacity="0.35" />
              <circle cx="45" cy="45" r="24" stroke="white" strokeWidth="1" fill="none" opacity="0.2" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#stadium-lights)" />
        </svg>
      );
    case 'grid':
      return (
        <svg className="absolute inset-0 h-full w-full opacity-25" preserveAspectRatio="none">
          <defs>
            <pattern id="tech-grid" width="42" height="42" patternUnits="userSpaceOnUse">
              <path d="M42 0H0v42" fill="none" stroke="white" strokeWidth="1" />
              <circle cx="0" cy="0" r="2" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#tech-grid)" />
        </svg>
      );
    case 'editorial':
      return (
        <svg className="absolute inset-0 h-full w-full opacity-25" preserveAspectRatio="none">
          <defs>
            <pattern id="editorial-lines" width="120" height="34" patternUnits="userSpaceOnUse">
              <rect x="12" y="10" width="96" height="3" rx="1.5" fill="white" opacity="0.6" />
              <rect x="12" y="21" width="64" height="3" rx="1.5" fill="white" opacity="0.35" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#editorial-lines)" />
        </svg>
      );
    case 'royal':
      return (
        <svg className="absolute inset-0 h-full w-full opacity-30" preserveAspectRatio="none">
          <defs>
            <pattern id="royal-diamonds" width="56" height="56" patternUnits="userSpaceOnUse">
              <path d="M28 4 L52 28 L28 52 L4 28 Z" fill="none" stroke="gold" strokeWidth="1" opacity="0.55" />
              <circle cx="28" cy="28" r="2.4" fill="gold" opacity="0.8" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#royal-diamonds)" />
        </svg>
      );
    case 'circuit':
      return (
        <svg className="absolute inset-0 h-full w-full opacity-30" preserveAspectRatio="none">
          <defs>
            <pattern id="circuit" width="110" height="60" patternUnits="userSpaceOnUse">
              <path
                d="M8 30 H36 V12 H66 V30 H100"
                fill="none"
                stroke="white"
                strokeWidth="1.4"
              />
              <circle cx="8" cy="30" r="2.6" fill="white" />
              <circle cx="100" cy="30" r="2.6" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#circuit)" />
        </svg>
      );
    case 'pulse':
      return (
        <svg className="absolute inset-0 h-full w-full opacity-35" preserveAspectRatio="none">
          <defs>
            <pattern id="pulse" width="140" height="70" patternUnits="userSpaceOnUse">
              <path
                d="M0 35 H40 L50 15 L62 55 L72 35 H140"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#pulse)" />
        </svg>
      );
    case 'federal':
      return (
        <svg className="absolute inset-0 h-full w-full opacity-25" preserveAspectRatio="none">
          <defs>
            <pattern id="federal" width="70" height="70" patternUnits="userSpaceOnUse">
              <path d="M0 70 L35 35 L70 70" fill="none" stroke="white" strokeWidth="1.2" />
              <path d="M0 40 L35 5 L70 40" fill="none" stroke="white" strokeWidth="1.2" opacity="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#federal)" />
        </svg>
      );
    case 'gallery':
      return (
        <svg className="absolute inset-0 h-full w-full opacity-30" preserveAspectRatio="none">
          <defs>
            <pattern id="gallery" width="76" height="76" patternUnits="userSpaceOnUse">
              <rect x="14" y="14" width="48" height="48" rx="8" fill="none" stroke="white" strokeWidth="1.2" transform="rotate(8 38 38)" />
              <circle cx="60" cy="18" r="3.4" fill="white" opacity="0.75" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#gallery)" />
        </svg>
      );
    case 'campus':
      return (
        <svg className="absolute inset-0 h-full w-full opacity-30" preserveAspectRatio="none">
          <defs>
            <pattern id="campus" width="84" height="58" patternUnits="userSpaceOnUse">
              <path d="M8 46 H76 M20 46 V26 M42 46 V26 M64 46 V26" stroke="white" strokeWidth="1.3" />
              <path d="M8 26 L42 10 L76 26" fill="none" stroke="white" strokeWidth="1.3" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#campus)" />
        </svg>
      );
  }
}
