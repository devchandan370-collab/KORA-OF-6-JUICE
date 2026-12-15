import { IngredientKind } from '../data/beverages';

interface IngredientArtworkProps {
  kind: IngredientKind;
  className?: string;
}

export function IngredientArtwork({ kind, className = 'w-16 h-16' }: IngredientArtworkProps) {
  switch (kind) {
    case 'tea-leaf':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="teaLeafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#9EC367" />
              <stop offset="55%" stopColor="#4F7D3C" />
              <stop offset="100%" stopColor="#23452A" />
            </linearGradient>
          </defs>
          <path
            d="M18 82 C16 48, 40 18, 86 14 C82 58, 54 84, 18 82 Z"
            fill="url(#teaLeafGrad)"
          />
          <path
            d="M20 80 C44 58, 62 38, 84 16"
            stroke="#D6E8AF"
            strokeWidth="2.2"
            strokeLinecap="round"
            fill="none"
            opacity="0.7"
          />
          <path
            d="M39 62 L33 43 M53 48 L47 31 M66 35 L60 22 M44 57 L62 60 M56 44 L72 46"
            stroke="#C7DF9B"
            strokeWidth="1.4"
            strokeLinecap="round"
            fill="none"
            opacity="0.5"
          />
        </svg>
      );

    case 'matcha-dust':
      return (
        <svg viewBox="0 0 120 100" className={className} aria-hidden="true">
          <defs>
            <radialGradient id="matchaDustGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#8EA85D" stopOpacity="0.88" />
              <stop offset="55%" stopColor="#5C823E" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#294D32" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="58" cy="52" rx="46" ry="30" fill="url(#matchaDustGrad)" />
          <circle cx="28" cy="40" r="3" fill="#A6C46F" opacity="0.8" />
          <circle cx="88" cy="36" r="2.5" fill="#C6DC93" opacity="0.85" />
          <circle cx="72" cy="68" r="3.5" fill="#8EA85D" opacity="0.75" />
          <circle cx="42" cy="64" r="2" fill="#E3EBCB" opacity="0.8" />
          <circle cx="96" cy="56" r="2" fill="#9BB865" opacity="0.7" />
        </svg>
      );

    case 'milk-drop':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <defs>
            <radialGradient id="milkDropGrad" cx="35%" cy="32%" r="65%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="70%" stopColor="#EEF2E1" />
              <stop offset="100%" stopColor="#D1DBC0" />
            </radialGradient>
          </defs>
          <path
            d="M50 12 C62 34, 78 48, 78 65 C78 81, 65 90, 50 90 C35 90, 22 81, 22 65 C22 48, 38 34, 50 12 Z"
            fill="url(#milkDropGrad)"
          />
          <ellipse cx="40" cy="56" rx="5" ry="9" transform="rotate(-18 40 56)" fill="#FFFFFF" opacity="0.85" />
        </svg>
      );

    case 'ice-cube':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="iceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
              <stop offset="48%" stopColor="#E4F4EE" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#B8D5C7" stopOpacity="0.65" />
            </linearGradient>
          </defs>
          <rect
            x="18"
            y="18"
            width="64"
            height="64"
            rx="14"
            fill="url(#iceGrad)"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeOpacity="0.7"
          />
          <path d="M26 30 L52 24 L42 52 L24 44 Z" fill="#FFFFFF" opacity="0.45" />
          <path d="M56 54 L76 46 L74 72 L52 74 Z" fill="#FFFFFF" opacity="0.28" />
        </svg>
      );

    case 'coffee-bean':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <defs>
            <radialGradient id="beanGrad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#7C4E34" />
              <stop offset="60%" stopColor="#422314" />
              <stop offset="100%" stopColor="#1D0E07" />
            </radialGradient>
          </defs>
          <ellipse cx="50" cy="50" rx="28" ry="39" transform="rotate(-22 50 50)" fill="url(#beanGrad)" />
          <path
            d="M38 18 C52 38, 44 62, 62 82"
            stroke="#160904"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M36 22 C44 36, 42 54, 52 74"
            stroke="#A57150"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
            opacity="0.55"
          />
        </svg>
      );

    case 'caramel-cube':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="caramelTop" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F5CA86" />
              <stop offset="100%" stopColor="#D28E42" />
            </linearGradient>
            <linearGradient id="caramelSide" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B8702C" />
              <stop offset="100%" stopColor="#6D3B16" />
            </linearGradient>
          </defs>
          <polygon points="50,14 84,32 50,50 16,32" fill="url(#caramelTop)" />
          <polygon points="16,32 50,50 50,86 16,68" fill="#C7823B" />
          <polygon points="50,50 84,32 84,68 50,86" fill="url(#caramelSide)" />
          <path d="M26 32 L50 20 L70 31" stroke="#FFF1D6" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.6" />
        </svg>
      );

    case 'caramel-ribbon':
      return (
        <svg viewBox="0 0 140 90" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ribbonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F4C782" />
              <stop offset="50%" stopColor="#C97F36" />
              <stop offset="100%" stopColor="#7C431A" />
            </linearGradient>
          </defs>
          <path
            d="M10 62 C34 18, 62 74, 88 30 C104 4, 122 36, 130 22 C126 52, 102 44, 86 64 C58 92, 34 38, 10 62 Z"
            fill="url(#ribbonGrad)"
          />
          <path
            d="M22 48 C42 26, 62 62, 88 34"
            stroke="#FFF0D1"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
            opacity="0.55"
          />
        </svg>
      );

    case 'cream-swirl':
      return (
        <svg viewBox="0 0 120 100" className={className} aria-hidden="true">
          <defs>
            <radialGradient id="creamSwirlGrad" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FFFBF3" />
              <stop offset="65%" stopColor="#F1DBB8" />
              <stop offset="100%" stopColor="#D6B180" />
            </radialGradient>
          </defs>
          <path
            d="M20 62 C16 40, 38 22, 62 24 C88 26, 104 42, 98 62 C92 78, 68 82, 46 76 C30 72, 22 72, 20 62 Z"
            fill="url(#creamSwirlGrad)"
          />
          <path d="M36 42 C52 34, 72 38, 82 50" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.7" />
        </svg>
      );

    case 'strawberry':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <defs>
            <radialGradient id="berryGrad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FF5F7E" />
              <stop offset="55%" stopColor="#D9274C" />
              <stop offset="100%" stopColor="#7C0F29" />
            </radialGradient>
          </defs>
          <path
            d="M50 88 C32 82, 18 58, 22 38 C25 24, 38 20, 50 22 C62 20, 75 24, 78 38 C82 58, 68 82, 50 88 Z"
            fill="url(#berryGrad)"
          />
          {/* Calyx leaves */}
          <path d="M50 24 C42 14, 32 16, 26 22 C36 24, 42 25, 50 24 Z" fill="#4E8B3D" />
          <path d="M50 24 C58 14, 68 16, 74 22 C64 24, 58 25, 50 24 Z" fill="#3B722C" />
          <path d="M50 24 C47 10, 53 10, 50 24 Z" fill="#63A54E" />
          {/* Seeds */}
          <g fill="#FFE4B5" opacity="0.88">
            <ellipse cx="36" cy="40" rx="1.6" ry="2.6" />
            <ellipse cx="50" cy="38" rx="1.6" ry="2.6" />
            <ellipse cx="64" cy="40" rx="1.6" ry="2.6" />
            <ellipse cx="42" cy="54" rx="1.6" ry="2.6" />
            <ellipse cx="58" cy="54" rx="1.6" ry="2.6" />
            <ellipse cx="50" cy="68" rx="1.6" ry="2.6" />
            <ellipse cx="34" cy="56" rx="1.4" ry="2.3" />
            <ellipse cx="66" cy="56" rx="1.4" ry="2.3" />
          </g>
          <ellipse cx="36" cy="34" rx="4" ry="8" transform="rotate(-15 36 34)" fill="#FFFFFF" opacity="0.32" />
        </svg>
      );

    case 'strawberry-leaf':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="sbLeaf" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7DC25E" />
              <stop offset="100%" stopColor="#2A6125" />
            </linearGradient>
          </defs>
          <path
            d="M50 14 C64 26, 76 46, 68 72 C60 82, 40 82, 32 72 C24 46, 36 26, 50 14 Z"
            fill="url(#sbLeaf)"
          />
          <path d="M50 18 L50 84" stroke="#BBE39C" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
          <path d="M50 38 L37 32 M50 54 L34 48 M50 38 L63 32 M50 54 L66 48" stroke="#BBE39C" strokeWidth="1.4" opacity="0.5" />
        </svg>
      );

    case 'pink-splash':
      return (
        <svg viewBox="0 0 130 100" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="pinkSplashGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFE3E9" />
              <stop offset="55%" stopColor="#F19CB3" />
              <stop offset="100%" stopColor="#C94B6E" />
            </linearGradient>
          </defs>
          <path
            d="M18 58 C24 30, 52 24, 72 36 C86 44, 102 24, 114 36 C118 52, 96 68, 72 68 C48 68, 28 76, 18 58 Z"
            fill="url(#pinkSplashGrad)"
          />
          <circle cx="96" cy="20" r="5" fill="#FFE3E9" opacity="0.9" />
          <circle cx="32" cy="24" r="3.5" fill="#F9BACB" opacity="0.85" />
          <path d="M34 48 C52 38, 68 48, 86 44" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.55" />
        </svg>
      );

    case 'mango-slice':
      return (
        <svg viewBox="0 0 110 100" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="mangoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF0AF" />
              <stop offset="45%" stopColor="#FFC443" />
              <stop offset="100%" stopColor="#E97D0C" />
            </linearGradient>
          </defs>
          <path
            d="M18 62 C22 28, 56 16, 92 28 C88 64, 56 84, 18 62 Z"
            fill="url(#mangoGrad)"
          />
          <path d="M28 52 C44 36, 66 32, 82 34" stroke="#FFF9D6" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.65" />
        </svg>
      );

    case 'passionfruit':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <defs>
            <radialGradient id="pfShell" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#943E63" />
              <stop offset="100%" stopColor="#4A1730" />
            </radialGradient>
            <radialGradient id="pfPulp" cx="45%" cy="45%" r="55%">
              <stop offset="0%" stopColor="#FFE169" />
              <stop offset="80%" stopColor="#F5A623" />
              <stop offset="100%" stopColor="#FFF3C4" />
            </radialGradient>
          </defs>
          <circle cx="50" cy="50" r="38" fill="url(#pfShell)" />
          <circle cx="50" cy="50" r="31" fill="#FFF2CD" />
          <circle cx="50" cy="50" r="27" fill="url(#pfPulp)" />
          <g fill="#2A1110">
            <ellipse cx="42" cy="42" rx="2.4" ry="3.4" transform="rotate(20 42 42)" />
            <ellipse cx="56" cy="39" rx="2.4" ry="3.4" transform="rotate(-15 56 39)" />
            <ellipse cx="48" cy="53" rx="2.4" ry="3.4" transform="rotate(8 48 53)" />
            <ellipse cx="62" cy="54" rx="2.3" ry="3.2" transform="rotate(35 62 54)" />
            <ellipse cx="38" cy="58" rx="2.3" ry="3.2" transform="rotate(-25 38 58)" />
            <ellipse cx="52" cy="65" rx="2.2" ry="3.1" />
          </g>
        </svg>
      );

    case 'tropical-leaf':
      return (
        <svg viewBox="0 0 110 110" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="tropLeafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6BB84D" />
              <stop offset="100%" stopColor="#1B5B33" />
            </linearGradient>
          </defs>
          <path
            d="M20 88 C18 48, 46 20, 92 18 C88 64, 58 90, 20 88 Z"
            fill="url(#tropLeafGrad)"
          />
          <path d="M22 86 L88 22" stroke="#BCE68B" strokeWidth="2.4" strokeLinecap="round" opacity="0.65" />
          <path d="M38 70 L28 46 M52 56 L42 32 M66 42 L58 24 M45 63 L68 68 M59 49 L80 54" stroke="#BCE68B" strokeWidth="1.6" strokeLinecap="round" opacity="0.5" />
        </svg>
      );

    case 'golden-drop':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <defs>
            <radialGradient id="goldDropGrad" cx="35%" cy="32%" r="65%">
              <stop offset="0%" stopColor="#FFF7C8" />
              <stop offset="55%" stopColor="#FFC443" />
              <stop offset="100%" stopColor="#D67406" />
            </radialGradient>
          </defs>
          <path
            d="M50 12 C64 34, 78 48, 78 65 C78 81, 65 90, 50 90 C35 90, 22 81, 22 65 C22 48, 36 34, 50 12 Z"
            fill="url(#goldDropGrad)"
          />
          <ellipse cx="40" cy="56" rx="4.5" ry="9" transform="rotate(-18 40 56)" fill="#FFFFFF" opacity="0.6" />
        </svg>
      );

    case 'blueberry':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <defs>
            <radialGradient id="bbGrad" cx="35%" cy="30%" r="68%">
              <stop offset="0%" stopColor="#8E7AD6" />
              <stop offset="50%" stopColor="#463475" />
              <stop offset="100%" stopColor="#211540" />
            </radialGradient>
          </defs>
          <circle cx="50" cy="52" r="34" fill="url(#bbGrad)" />
          <path d="M40 22 L45 16 L50 21 L55 16 L60 22 L54 26 L46 26 Z" fill="#2E2052" />
          <ellipse cx="38" cy="40" rx="6" ry="9" transform="rotate(-22 38 40)" fill="#C9BCEF" opacity="0.45" />
        </svg>
      );

    case 'lavender-sprig':
      return (
        <svg viewBox="0 0 100 120" className={className} aria-hidden="true">
          <path d="M50 108 L50 24" stroke="#6F8C58" strokeWidth="3" strokeLinecap="round" />
          <g fill="#B9A3E3">
            <ellipse cx="50" cy="20" rx="6" ry="9" />
            <ellipse cx="40" cy="34" rx="6" ry="8" transform="rotate(-25 40 34)" />
            <ellipse cx="60" cy="34" rx="6" ry="8" transform="rotate(25 60 34)" />
            <ellipse cx="38" cy="50" rx="6" ry="9" transform="rotate(-28 38 50)" />
            <ellipse cx="62" cy="50" rx="6" ry="9" transform="rotate(28 62 50)" />
            <ellipse cx="40" cy="66" rx="5.5" ry="8" transform="rotate(-25 40 66)" />
            <ellipse cx="60" cy="66" rx="5.5" ry="8" transform="rotate(25 60 66)" />
          </g>
          <g fill="#E5D9FA" opacity="0.7">
            <circle cx="48" cy="18" r="2" />
            <circle cx="38" cy="32" r="2" />
            <circle cx="58" cy="48" r="2" />
          </g>
        </svg>
      );

    case 'petal':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="petalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F3EBFF" />
              <stop offset="60%" stopColor="#BA9EE8" />
              <stop offset="100%" stopColor="#6D53A3" />
            </linearGradient>
          </defs>
          <path
            d="M50 14 C72 24, 80 54, 58 84 C48 88, 42 86, 36 80 C20 56, 28 26, 50 14 Z"
            fill="url(#petalGrad)"
          />
          <path d="M48 24 C46 44, 48 64, 50 78" stroke="#FFFFFF" strokeWidth="1.6" opacity="0.5" fill="none" />
        </svg>
      );

    case 'purple-drop':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <defs>
            <radialGradient id="purpDropGrad" cx="35%" cy="32%" r="65%">
              <stop offset="0%" stopColor="#E5D9FA" />
              <stop offset="55%" stopColor="#9474C9" />
              <stop offset="100%" stopColor="#432F6E" />
            </radialGradient>
          </defs>
          <path
            d="M50 12 C64 34, 78 48, 78 65 C78 81, 65 90, 50 90 C35 90, 22 81, 22 65 C22 48, 36 34, 50 12 Z"
            fill="url(#purpDropGrad)"
          />
          <ellipse cx="40" cy="56" rx="4.5" ry="9" transform="rotate(-18 40 56)" fill="#FFFFFF" opacity="0.55" />
        </svg>
      );

    case 'chocolate-chunk':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="chocTop" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6E4934" />
              <stop offset="100%" stopColor="#3B2316" />
            </linearGradient>
          </defs>
          <polygon points="22,28 62,16 84,42 42,58" fill="url(#chocTop)" />
          <polygon points="22,28 42,58 38,84 16,56" fill="#4D3020" />
          <polygon points="42,58 84,42 78,72 38,84" fill="#23140D" />
          <path d="M28 31 L60 20" stroke="#9C7157" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
        </svg>
      );

    case 'cocoa-dust':
      return (
        <svg viewBox="0 0 120 100" className={className} aria-hidden="true">
          <defs>
            <radialGradient id="cocoaDustGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#8F654B" stopOpacity="0.85" />
              <stop offset="55%" stopColor="#523322" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#251710" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="60" cy="50" rx="44" ry="28" fill="url(#cocoaDustGrad)" />
          <circle cx="32" cy="40" r="2.8" fill="#B08B70" opacity="0.8" />
          <circle cx="84" cy="38" r="2.5" fill="#9A7257" opacity="0.85" />
          <circle cx="68" cy="66" r="3" fill="#7D563E" opacity="0.75" />
          <circle cx="44" cy="62" r="2" fill="#C7A68F" opacity="0.75" />
        </svg>
      );

    case 'molten-ribbon':
      return (
        <svg viewBox="0 0 140 90" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="moltenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8B5E42" />
              <stop offset="50%" stopColor="#462819" />
              <stop offset="100%" stopColor="#1D0F08" />
            </linearGradient>
          </defs>
          <path
            d="M12 60 C34 16, 60 72, 86 28 C102 6, 122 36, 130 22 C126 52, 102 44, 84 64 C56 90, 34 38, 12 60 Z"
            fill="url(#moltenGrad)"
          />
          <path
            d="M24 46 C42 26, 62 60, 86 34"
            stroke="#C7A48C"
            strokeWidth="2.2"
            strokeLinecap="round"
            fill="none"
            opacity="0.55"
          />
        </svg>
      );
  }
}
