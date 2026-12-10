/**
 * BangladeshHeritageBackdrop
 * Serene, airy riverine Bangladesh panoramic artwork for the hero section:
 * - Subtle Nakshi / Jamdani woven top border & warm morning sun glow
 * - Distant Bangladesh heritage silhouettes (Jatiyo Smriti Soudho, Shaheed Minar, Historic Bengal Mosque)
 * - Rural Bengal landscape (coconut & tal palm trees, village cottages, bamboo bridge, terraced paddy fields)
 * - Winding Bengal river & meandering village canal with drifting Paltola Nouka (sailed country boats)
 * - Floating Shapla (national water lilies) and swaying Kashful reeds along the banks
 *
 * Pure SSR-safe SVG + compositor-only CSS animations (respects prefers-reduced-motion).
 */
export function BangladeshHeritageBackdrop() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* 1. Subtle Jamdani / Nakshi geometric heritage trim along top edge */}
      <svg
        viewBox="0 0 1440 24"
        fill="none"
        preserveAspectRatio="none"
        className="absolute top-0 left-0 right-0 h-5 w-full opacity-35"
      >
        <defs>
          <pattern
            id="bd-hero-jamdani"
            width="48"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M24 2L34 12L24 22L14 12L24 2Z"
              stroke="#3B82F6"
              strokeWidth="0.9"
              strokeOpacity="0.45"
            />
            <path
              d="M24 6.5L29.5 12L24 17.5L18.5 12L24 6.5Z"
              fill="#60A5FA"
              fillOpacity="0.22"
            />
            <path
              d="M0 12H10M38 12H48"
              stroke="#0EA5E9"
              strokeWidth="0.8"
              strokeOpacity="0.35"
            />
            <circle cx="24" cy="12" r="1.4" fill="#F59E0B" fillOpacity="0.45" />
          </pattern>
        </defs>
        <rect width="1440" height="24" fill="url(#bd-hero-jamdani)" />
      </svg>

      {/* 2. Upper atmospheric morning sky: golden-hour sun halo, drifting clouds & flying birds */}
      <svg
        viewBox="0 0 1440 340"
        fill="none"
        preserveAspectRatio="xMidYMin slice"
        className="absolute top-0 left-0 right-0 h-[240px] sm:h-[300px] lg:h-[340px] w-full"
      >
        <defs>
          <radialGradient
            id="bd-hero-sun-halo"
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(920 92) rotate(90) scale(210 340)"
          >
            <stop offset="0%" stopColor="#FEF3C7" stopOpacity="0.72" />
            <stop offset="42%" stopColor="#E0F2FE" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#EFF6FF" stopOpacity="0" />
          </radialGradient>
          <radialGradient
            id="bd-hero-sun-core"
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(920 88) scale(46)"
          >
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.75" />
            <stop offset="65%" stopColor="#FCD34D" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#FDE68A" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Warm morning Bengal sun */}
        <ellipse cx="920" cy="92" rx="340" ry="190" fill="url(#bd-hero-sun-halo)" />
        <circle cx="920" cy="88" r="46" fill="url(#bd-hero-sun-core)" />

        {/* Soft drifting clouds */}
        <g className="bangla-cloud-slow" opacity="0.75">
          <path
            d="M140 94C140 82 151 73 165 73C172 60 187 52 204 54C217 44 238 46 248 59C262 60 272 71 272 84C272 95 263 102 251 102H154C146 102 140 99 140 94Z"
            fill="#FFFFFF"
            fillOpacity="0.72"
          />
          <path
            d="M1120 78C1120 68 1130 61 1142 61C1149 50 1163 44 1178 46C1190 38 1208 40 1217 51C1229 52 1238 61 1238 72C1238 81 1230 86 1219 86H1133C1125 86 1120 83 1120 78Z"
            fill="#FFFFFF"
            fillOpacity="0.68"
          />
        </g>
        <g className="bangla-cloud-medium" opacity="0.62">
          <path
            d="M640 62C640 53 649 47 660 47C666 37 679 31 693 33C704 26 720 28 728 38C739 39 747 47 747 57C747 65 740 69 730 69H651C644 69 640 67 640 62Z"
            fill="#FFFFFF"
            fillOpacity="0.68"
          />
          <path
            d="M1285 138C1285 131 1292 126 1301 126C1306 118 1317 113 1329 115C1338 109 1351 111 1357 119C1366 120 1373 126 1373 134C1373 140 1367 144 1359 144H1294C1288 144 1285 142 1285 138Z"
            fill="#FFFFFF"
            fillOpacity="0.58"
          />
        </g>

        {/* Distant flock of Bengal birds (পাখির ঝাঁক) */}
        <g
          className="bangla-birds-glide"
          stroke="#64748B"
          strokeOpacity="0.42"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M518 112Q524 106 530 112Q536 106 542 112" />
          <path d="M548 100Q553 95 558 100Q563 95 568 100" />
          <path d="M575 114Q579 110 583 114Q587 110 591 114" />
          <path d="M534 124Q538 120 542 124Q546 120 550 124" />
          <path d="M1018 84Q1023 79 1028 84Q1033 79 1038 84" />
          <path d="M1044 74Q1048 70 1052 74Q1056 70 1060 74" />
          <path d="M1066 88Q1070 84 1074 88Q1078 84 1082 88" />
        </g>
      </svg>

      {/* 3. Main panoramic Bangladesh heritage, village, river & canal landscape */}
      <svg
        viewBox="0 0 1440 460"
        fill="none"
        preserveAspectRatio="xMidYMax slice"
        className="absolute bottom-0 left-0 right-0 h-[320px] sm:h-[390px] lg:h-[460px] w-full"
      >
        <defs>
          {/* Misty heritage horizon gradient */}
          <linearGradient id="bd-hero-mist-horizon" x1="720" y1="70" x2="720" y2="270" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#DBEAFE" stopOpacity="0.12" />
          </linearGradient>

          {/* Distant green Bengal skyline */}
          <linearGradient id="bd-hero-far-green" x1="720" y1="150" x2="720" y2="275" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#A7F3D0" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#6EE7B7" stopOpacity="0.34" />
          </linearGradient>

          {/* Mid-ground lush village bank & paddy field */}
          <linearGradient id="bd-hero-paddy-left" x1="220" y1="210" x2="220" y2="395" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#BBF7D0" stopOpacity="0.72" />
            <stop offset="55%" stopColor="#86EFAC" stopOpacity="0.56" />
            <stop offset="100%" stopColor="#6EE7B7" stopOpacity="0.45" />
          </linearGradient>

          <linearGradient id="bd-hero-paddy-right" x1="1200" y1="205" x2="1200" y2="395" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D1FAE5" stopOpacity="0.75" />
            <stop offset="55%" stopColor="#A7F3D0" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#6EE7B7" stopOpacity="0.46" />
          </linearGradient>

          {/* Wide river water gradient */}
          <linearGradient id="bd-hero-river" x1="720" y1="255" x2="720" y2="455" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#BAE6FD" stopOpacity="0.68" />
            <stop offset="48%" stopColor="#7DD3FC" stopOpacity="0.62" />
            <stop offset="100%" stopColor="#93C5FD" stopOpacity="0.72" />
          </linearGradient>

          {/* Meandering village canal gradient */}
          <linearGradient id="bd-hero-canal" x1="360" y1="230" x2="540" y2="385" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.92" />
            <stop offset="55%" stopColor="#7DD3FC" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.6" />
          </linearGradient>

          {/* Boat sail warm cream & terracotta */}
          <linearGradient id="bd-hero-sail-1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#FEF3C7" stopOpacity="0.88" />
          </linearGradient>
          <linearGradient id="bd-hero-sail-2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFBEB" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#FDE68A" stopOpacity="0.84" />
          </linearGradient>
        </defs>

        {/* === LAYER A: DISTANT BANGLADESH HERITAGE LANDMARKS === */}
        <g opacity="0.78">
          {/* Soft mist ridge behind landmarks */}
          <path
            d="M0 245C190 218 370 214 570 232C760 249 950 215 1140 210C1275 206 1370 218 1440 228V295H0V245Z"
            fill="url(#bd-hero-mist-horizon)"
          />

          {/* 1. Jatiyo Smriti Soudho (জাতীয় স্মৃতিসৌধ) — subtle left-center horizon */}
          <g transform="translate(472, 134)" fill="#93C5FD" fillOpacity="0.46">
            <polygon points="48,0 18,96 78,96" />
            <polygon points="48,14 10,96 86,96" fillOpacity="0.34" />
            <polygon points="48,29 2,96 94,96" fillOpacity="0.28" />
            <polygon points="48,45 -6,96 102,96" fillOpacity="0.22" />
            <rect x="46.8" y="4" width="2.4" height="92" fill="#FFFFFF" fillOpacity="0.42" />
          </g>

          {/* 2. Shaheed Minar (শহীদ মিনার) — soft sun disc + iconic pillars */}
          <g transform="translate(652, 148)">
            {/* Pastel crimson-rose heritage sun behind Shaheed Minar */}
            <circle cx="44" cy="46" r="24" fill="#FDA4AF" fillOpacity="0.38" />
            {/* Base platform */}
            <rect x="6" y="76" width="76" height="6" rx="2" fill="#93C5FD" fillOpacity="0.58" />
            <rect x="14" y="71" width="60" height="5" rx="1.5" fill="#93C5FD" fillOpacity="0.5" />
            {/* Left double pillar */}
            <rect x="18" y="34" width="4.5" height="37" rx="1.5" fill="#60A5FA" fillOpacity="0.55" />
            <rect x="26" y="34" width="4.5" height="37" rx="1.5" fill="#60A5FA" fillOpacity="0.55" />
            <rect x="18" y="34" width="12.5" height="3.5" rx="1" fill="#60A5FA" fillOpacity="0.55" />
            {/* Center tall bent pillar */}
            <path
              d="M37 71V20L44 10L51 20V71H47V22L44 16L41 22V71H37Z"
              fill="#3B82F6"
              fillOpacity="0.56"
            />
            {/* Right double pillar */}
            <rect x="57" y="34" width="4.5" height="37" rx="1.5" fill="#60A5FA" fillOpacity="0.55" />
            <rect x="65" y="34" width="4.5" height="37" rx="1.5" fill="#60A5FA" fillOpacity="0.55" />
            <rect x="57" y="34" width="12.5" height="3.5" rx="1" fill="#60A5FA" fillOpacity="0.55" />
          </g>

          {/* 3. Historic Bengal Mosque (ষাট গম্বুজ / ঐতিহ্যবাহী মসজিদ) — right-center horizon */}
          <g transform="translate(1070, 128)">
            {/* Side minarets */}
            <path
              d="M12 98V36L17 22L22 36V98H12Z"
              fill="#60A5FA"
              fillOpacity="0.46"
            />
            <path
              d="M158 98V36L163 22L168 36V98H158Z"
              fill="#60A5FA"
              fillOpacity="0.46"
            />
            {/* Main facade & multi-domes */}
            <path
              d="M22 98V62C22 51 32 42 44 42C56 42 66 51 66 62V54C66 36 78 24 90 16C102 24 114 36 114 54V62C114 51 124 42 136 42C148 42 158 51 158 62V98H22Z"
              fill="#93C5FD"
              fillOpacity="0.5"
            />
            {/* Crescent finial */}
            <path d="M90 16V10" stroke="#60A5FA" strokeWidth="1.6" strokeLinecap="round" strokeOpacity="0.7" />
            <path
              d="M93 5.2C90.6 5.4 89 7 89.2 9.1C89.3 11.1 91.1 12.5 93.2 12.3C91.6 11.5 90.8 10.2 90.9 8.7C91 7.2 91.8 5.9 93 5.2Z"
              fill="#60A5FA"
              fillOpacity="0.7"
            />
            {/* Subtle terracotta arch openings */}
            <rect x="40" y="72" width="11" height="22" rx="5.5" fill="#FFFFFF" fillOpacity="0.52" />
            <rect x="83" y="66" width="14" height="28" rx="7" fill="#FFFFFF" fillOpacity="0.58" />
            <rect x="129" y="72" width="11" height="22" rx="5.5" fill="#FFFFFF" fillOpacity="0.52" />
          </g>
        </g>

        {/* === LAYER B: FAR GREEN TREELINE & RURAL VILLAGE HORIZON === */}
        <path
          d="M0 250C75 232 130 228 195 236C245 242 290 218 355 224C420 230 470 245 550 246C650 248 730 236 840 244C935 251 1015 226 1105 222C1195 218 1285 226 1355 218C1395 213 1422 216 1440 222V290H0V250Z"
          fill="url(#bd-hero-far-green)"
        />

        {/* Soft rounded Bengal village tree groves (আম-বট গাছের ঝোপ) */}
        <g fill="#6EE7B7" fillOpacity="0.55">
          <circle cx="52" cy="236" r="24" />
          <circle cx="80" cy="240" r="20" />
          <circle cx="110" cy="244" r="18" />
          <circle cx="268" cy="234" r="22" />
          <circle cx="296" cy="238" r="19" />
          <circle cx="985" cy="240" r="21" />
          <circle cx="1014" cy="242" r="18" />
          <circle cx="1295" cy="222" r="26" />
          <circle cx="1332" cy="226" r="23" />
          <circle cx="1370" cy="220" r="27" />
          <circle cx="1412" cy="224" r="24" />
        </g>

        {/* === LAYER C: WIDE FLOWING BENGAL RIVER (নদী) === */}
        <path
          d="M0 264C220 254 450 262 720 264C980 266 1220 250 1440 258V460H0V264Z"
          fill="url(#bd-hero-river)"
        />

        {/* Subtle distant river shoreline reflection */}
        <path
          d="M0 272C260 264 520 272 780 272C1020 272 1240 260 1440 266"
          stroke="#FFFFFF"
          strokeOpacity="0.55"
          strokeWidth="1.5"
        />

        {/* === LAYER D: LEFT RURAL VILLAGE BANK, PADDY FIELDS & MEANDERING CANAL (খাল/নালা) === */}
        {/* Lush left riverbank peninsula */}
        <path
          d="M-10 256C95 250 198 258 292 276C386 294 470 318 556 354C610 376 664 398 730 426L730 460H-10V256Z"
          fill="url(#bd-hero-paddy-left)"
        />

        {/* Golden-green paddy field contour terraces (ধানের ক্ষেত) on left slope */}
        <g stroke="#34D399" strokeOpacity="0.38" strokeWidth="1.3" fill="none">
          <path d="M18 308C92 296 168 300 245 318" />
          <path d="M8 326C95 312 184 318 274 340" />
          <path d="M0 346C100 332 198 338 298 364" />
          <path d="M46 292C110 284 172 288 228 300" stroke="#FBBF24" strokeOpacity="0.34" />
        </g>

        {/* Meandering rural village canal / stream (গ্রামীণ খাল ও নালা) winding from village into the main river */}
        <path
          d="M174 260C208 274 214 294 186 312C156 330 168 352 246 364C328 376 382 356 446 376C498 392 544 410 618 426L566 446C496 426 442 404 388 394C312 380 244 396 172 374C116 356 112 324 150 304C178 288 184 274 152 260Z"
          fill="url(#bd-hero-canal)"
        />
        {/* Soft highlight along canal banks */}
        <path
          d="M174 260C208 274 214 294 186 312C156 330 168 352 246 364C328 376 382 356 446 376C498 392 544 410 618 426"
          stroke="#FFFFFF"
          strokeOpacity="0.62"
          strokeWidth="1.4"
        />

        {/* Traditional Bamboo Footbridge (বাঁশের সাঁকো) arching over the village canal */}
        <g transform="translate(210, 338)" opacity="0.86">
          {/* Support bamboo poles into canal */}
          <path d="M12 22L8 44M42 18L44 42M74 21L78 44" stroke="#92400E" strokeOpacity="0.58" strokeWidth="2.2" strokeLinecap="round" />
          {/* Curved bamboo walkway */}
          <path d="M0 28Q43 10 88 27" stroke="#B45309" strokeOpacity="0.72" strokeWidth="3.2" strokeLinecap="round" />
          {/* Handrail rope & bamboo */}
          <path d="M4 17Q43 0 84 16" stroke="#D97706" strokeOpacity="0.64" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M12 16V24M30 10V19M56 10V19M74 16V24" stroke="#B45309" strokeOpacity="0.58" strokeWidth="1.4" />
        </g>

        {/* Charming Bengali Village Cottages (গ্রামের চালাঘর) on the left bank */}
        <g transform="translate(76, 224)" opacity="0.9">
          {/* Larger Chouchala cottage */}
          <path d="M8 32L32 14L58 32H8Z" fill="#D97706" fillOpacity="0.62" />
          <path d="M4 33Q33 13 62 33" stroke="#B45309" strokeOpacity="0.7" strokeWidth="2" strokeLinecap="round" />
          <rect x="14" y="32" width="38" height="22" rx="1.5" fill="#FEF3C7" fillOpacity="0.92" />
          <rect x="28" y="38" width="9" height="16" rx="1" fill="#92400E" fillOpacity="0.55" />
          <rect x="18" y="38" width="6" height="6" rx="0.8" fill="#60A5FA" fillOpacity="0.55" />
          <rect x="42" y="38" width="6" height="6" rx="0.8" fill="#60A5FA" fillOpacity="0.55" />

          {/* Smaller side cottage */}
          <path d="M62 38L80 25L98 38H62Z" fill="#EA580C" fillOpacity="0.52" />
          <rect x="66" y="38" width="28" height="16" rx="1.5" fill="#FFFBEB" fillOpacity="0.9" />
          <rect x="76" y="43" width="7" height="11" rx="1" fill="#92400E" fillOpacity="0.5" />

          {/* Traditional haystack (খড়ের গাদা) */}
          <path d="M104 54C104 42 110 34 116 34C122 34 128 42 128 54H104Z" fill="#F59E0B" fillOpacity="0.48" />
        </g>

        {/* Left Coconut & Tal Palm Trees (নারিকেল ও তাল গাছ) */}
        <g opacity="0.82">
          {/* Tall curved Coconut tree 1 */}
          <path d="M36 274Q48 228 60 190" stroke="#047857" strokeOpacity="0.56" strokeWidth="3.6" strokeLinecap="round" />
          <g fill="#10B981" fillOpacity="0.64" transform="translate(60, 190)">
            <path d="M0 0Q-24 -8 -34 10Q-14 4 0 0Z" />
            <path d="M0 0Q-18 -20 -30 -12Q-12 -10 0 0Z" />
            <path d="M0 0Q-2 -24 12 -28Q6 -12 0 0Z" />
            <path d="M0 0Q22 -16 34 -4Q16 -4 0 0Z" />
            <path d="M0 0Q24 2 28 18Q12 8 0 0Z" />
            <path d="M0 0Q-10 12 -18 24Q-4 14 0 0Z" />
          </g>

          {/* Leaning Coconut tree 2 near canal */}
          <path d="M196 272Q208 238 224 210" stroke="#047857" strokeOpacity="0.52" strokeWidth="3" strokeLinecap="round" />
          <g fill="#059669" fillOpacity="0.58" transform="translate(224, 210)">
            <path d="M0 0Q-20 -6 -28 8Q-12 3 0 0Z" />
            <path d="M0 0Q-14 -18 -22 -10Q-8 -8 0 0Z" />
            <path d="M0 0Q2 -20 14 -22Q8 -10 0 0Z" />
            <path d="M0 0Q20 -12 28 0Q14 -2 0 0Z" />
            <path d="M0 0Q18 4 22 16Q10 6 0 0Z" />
          </g>
        </g>

        {/* === LAYER E: RIGHT RURAL BANK, VILLAGE HUT & PALM GROVE === */}
        <path
          d="M1450 248C1360 244 1265 256 1185 280C1110 302 1045 338 965 376C908 403 854 428 796 460H1450V248Z"
          fill="url(#bd-hero-paddy-right)"
        />

        {/* Soft paddy field lines on right bank */}
        <g stroke="#34D399" strokeOpacity="0.36" strokeWidth="1.3" fill="none">
          <path d="M1425 304C1350 296 1272 308 1196 332" />
          <path d="M1432 328C1345 318 1255 332 1168 362" />
          <path d="M1435 354C1340 344 1244 360 1148 394" />
        </g>

        {/* Right-side rural cottage & bamboo grove */}
        <g transform="translate(1228, 224)" opacity="0.88">
          <path d="M6 34L30 16L54 34H6Z" fill="#D97706" fillOpacity="0.58" />
          <rect x="12" y="34" width="36" height="20" rx="1.5" fill="#FFFBEB" fillOpacity="0.92" />
          <rect x="26" y="40" width="8" height="14" rx="1" fill="#92400E" fillOpacity="0.52" />
          <rect x="16" y="40" width="6" height="6" rx="0.8" fill="#60A5FA" fillOpacity="0.52" />
        </g>

        {/* Right Coconut & Tal Palm Trees (তাল ও নারিকেল গাছ) */}
        <g opacity="0.84">
          {/* Tall Tal (Palmyra) Palm tree */}
          <path d="M1352 276Q1346 226 1340 176" stroke="#065F46" strokeOpacity="0.54" strokeWidth="3.8" strokeLinecap="round" />
          <g fill="#059669" fillOpacity="0.6" transform="translate(1340, 176)">
            <circle cx="0" cy="-2" r="14" fillOpacity="0.38" />
            <path d="M0 0L-22 -8L-12 2Z" />
            <path d="M0 0L-18 -18L-6 -6Z" />
            <path d="M0 0L-2 -24L6 -8Z" />
            <path d="M0 0L18 -18L10 -4Z" />
            <path d="M0 0L24 -4L10 4Z" />
            <path d="M0 0L16 14L4 6Z" />
            <path d="M0 0L-16 14L-4 6Z" />
          </g>

          {/* Curved Coconut tree leaning over the river */}
          <path d="M1288 286Q1266 246 1244 214" stroke="#047857" strokeOpacity="0.52" strokeWidth="3.2" strokeLinecap="round" />
          <g fill="#10B981" fillOpacity="0.62" transform="translate(1244, 214)">
            <path d="M0 0Q-24 -6 -32 10Q-14 4 0 0Z" />
            <path d="M0 0Q-18 -18 -26 -10Q-10 -8 0 0Z" />
            <path d="M0 0Q2 -22 16 -24Q8 -10 0 0Z" />
            <path d="M0 0Q22 -12 30 2Q14 -2 0 0Z" />
            <path d="M0 0Q18 6 20 18Q8 8 0 0Z" />
          </g>
        </g>

        {/* === LAYER F: ANIMATED RIVER SHIMMER & PALTOLA NOUKA (পালতোলা নৌকা) === */}
        {/* Animated sunlit water shimmer lines */}
        <g
          className="bangla-water-shimmer"
          stroke="#FFFFFF"
          strokeLinecap="round"
          strokeWidth="1.6"
        >
          <path d="M475 292H540" strokeOpacity="0.58" />
          <path d="M620 306H705" strokeOpacity="0.66" />
          <path d="M775 294H845" strokeOpacity="0.54" />
          <path d="M915 312H988" strokeOpacity="0.6" />
          <path d="M560 338H648" strokeOpacity="0.55" />
          <path d="M718 354H820" strokeOpacity="0.64" />
          <path d="M865 344H938" strokeOpacity="0.52" />
          <path d="M640 388H748" strokeOpacity="0.56" />
          <path d="M238 370H286" strokeOpacity="0.68" />
          <path d="M358 378H412" strokeOpacity="0.62" />
        </g>

        {/* Boat 1: Main Traditional Paltola Nouka (পালতোলা নৌকা) gliding gently across the river */}
        <g className="bangla-boat-drift">
          <g transform="translate(652, 276)">
            {/* Soft water reflection */}
            <ellipse cx="44" cy="59" rx="46" ry="5" fill="#0284C7" fillOpacity="0.16" />
            <path d="M12 63H76" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.4" strokeLinecap="round" />

            {/* Mast */}
            <line x1="42" y1="6" x2="42" y2="48" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />

            {/* Billowing sail (পাল) with classic Bengal terracotta stripe */}
            <path
              d="M42 9C66 14 78 28 73 45C58 43 48 42 42 43V9Z"
              fill="url(#bd-hero-sail-1)"
              stroke="#E2E8F0"
              strokeWidth="0.8"
            />
            <path
              d="M42 22C60 24 70 30 74 35"
              stroke="#EA580C"
              strokeOpacity="0.62"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path
              d="M42 32C58 34 68 38 72 41"
              stroke="#2563EB"
              strokeOpacity="0.45"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            {/* Secondary inner jib sail */}
            <path
              d="M40 14C28 22 22 33 24 44L40 43V14Z"
              fill="#FFFFFF"
              fillOpacity="0.82"
            />

            {/* Woven bamboo canopy (ছই) */}
            <path
              d="M20 48C23 39 36 39 39 48H20Z"
              fill="#D97706"
              fillOpacity="0.72"
            />

            {/* Boatman (মাঝি) with oar */}
            <circle cx="14" cy="40" r="2.6" fill="#1E3A8A" fillOpacity="0.72" />
            <path d="M14 43L12 50M14 45L6 56" stroke="#1E3A8A" strokeOpacity="0.68" strokeWidth="1.7" strokeLinecap="round" />

            {/* Graceful curved wooden hull */}
            <path
              d="M0 47C16 58 72 58 88 45C76 51 16 51 0 47Z"
              fill="#7C2D12"
              fillOpacity="0.84"
            />
            <path
              d="M2 47C18 54 70 54 86 45"
              stroke="#F59E0B"
              strokeOpacity="0.65"
              strokeWidth="1.2"
            />
          </g>
        </g>

        {/* Boat 2: Distant smaller sailed boat on right river horizon */}
        <g className="bangla-boat-drift-reverse" opacity="0.85">
          <g transform="translate(944, 266) scale(0.76)">
            <ellipse cx="38" cy="56" rx="38" ry="4" fill="#0284C7" fillOpacity="0.14" />
            <line x1="38" y1="8" x2="38" y2="46" stroke="#78350F" strokeWidth="1.9" />
            <path
              d="M38 10C18 16 10 29 14 44C26 42 33 42 38 43V10Z"
              fill="url(#bd-hero-sail-2)"
              stroke="#E2E8F0"
              strokeWidth="0.8"
            />
            <path
              d="M38 24C24 26 16 31 13 36"
              stroke="#DC2626"
              strokeOpacity="0.52"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M44 46C46 39 56 39 58 46H44Z"
              fill="#B45309"
              fillOpacity="0.68"
            />
            <path
              d="M2 45C16 56 64 56 76 44C64 49 16 49 2 45Z"
              fill="#7C2D12"
              fillOpacity="0.78"
            />
          </g>
        </g>

        {/* Boat 3: Quiet wooden dingi moored beside the rural village canal */}
        <g transform="translate(306, 356) scale(0.68)" opacity="0.82">
          <ellipse cx="32" cy="24" rx="32" ry="4" fill="#0369A1" fillOpacity="0.15" />
          <path d="M0 16C12 26 52 26 64 15C52 20 12 20 0 16Z" fill="#78350F" fillOpacity="0.78" />
          <path d="M18 16C21 9 34 9 37 16H18Z" fill="#D97706" fillOpacity="0.68" />
        </g>

        {/* === LAYER G: NATIONAL WATER LILIES (শাপলা ফুল) & KASHFUL REEDS (কাশফুল) === */}
        {/* Left canal bank Shapla cluster */}
        <g transform="translate(116, 368)" opacity="0.92">
          {/* Lily pads */}
          <ellipse cx="22" cy="18" rx="18" ry="6.5" fill="#10B981" fillOpacity="0.62" />
          <ellipse cx="52" cy="24" rx="14" ry="5" fill="#059669" fillOpacity="0.54" />
          {/* Primary blooming Shapla */}
          <g transform="translate(22, 13)">
            <path d="M0 2C-9 -3 -12 -10 -4 -14C-2 -8 0 -4 0 2Z" fill="#FFFFFF" />
            <path d="M0 2C9 -3 12 -10 4 -14C2 -8 0 -4 0 2Z" fill="#FFFFFF" />
            <path d="M0 2C-5 -6 -4 -15 0 -18C4 -15 5 -6 0 2Z" fill="#FFF1F2" />
            <path d="M0 2C-12 0 -15 -6 -10 -10C-5 -7 -2 -3 0 2Z" fill="#FFE4E6" />
            <path d="M0 2C12 0 15 -6 10 -10C5 -7 2 -3 0 2Z" fill="#FFE4E6" />
            <circle cx="0" cy="-5" r="2.4" fill="#FBBF24" />
          </g>
          {/* Secondary smaller Shapla bud */}
          <g transform="translate(52, 20) scale(0.75)">
            <path d="M0 2C-8 -2 -10 -8 -3 -12C-1 -6 0 -3 0 2Z" fill="#FFFFFF" />
            <path d="M0 2C8 -2 10 -8 3 -12C1 -6 0 -3 0 2Z" fill="#FFFFFF" />
            <path d="M0 2C-4 -5 -3 -13 0 -15C3 -13 4 -5 0 2Z" fill="#FCE7F3" />
            <circle cx="0" cy="-4" r="2" fill="#F59E0B" />
          </g>
        </g>

        {/* Right river bank Shapla cluster */}
        <g transform="translate(1062, 366)" opacity="0.9">
          <ellipse cx="26" cy="18" rx="17" ry="6" fill="#10B981" fillOpacity="0.58" />
          <ellipse cx="58" cy="13" rx="13" ry="4.8" fill="#059669" fillOpacity="0.5" />
          <g transform="translate(26, 13)">
            <path d="M0 2C-9 -3 -12 -10 -4 -14C-2 -8 0 -4 0 2Z" fill="#FFFFFF" />
            <path d="M0 2C9 -3 12 -10 4 -14C2 -8 0 -4 0 2Z" fill="#FFFFFF" />
            <path d="M0 2C-5 -6 -4 -15 0 -18C4 -15 5 -6 0 2Z" fill="#FFF1F2" />
            <circle cx="0" cy="-5" r="2.3" fill="#FBBF24" />
          </g>
        </g>

        {/* Swaying Kashful reeds (কাশফুল) framing lower corners */}
        <g className="bangla-reed-sway" opacity="0.82">
          {/* Left Kashful tuft */}
          <g transform="translate(30, 344)">
            <path d="M8 58Q4 32 12 8" stroke="#059669" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M18 58Q22 34 30 14" stroke="#059669" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M2 58Q-4 36 0 18" stroke="#10B981" strokeWidth="1.3" strokeLinecap="round" />
            <ellipse cx="13" cy="8" rx="4.5" ry="12" transform="rotate(12 13 8)" fill="#FFFFFF" fillOpacity="0.9" />
            <ellipse cx="31" cy="14" rx="4" ry="10.5" transform="rotate(24 31 14)" fill="#F8FAFC" fillOpacity="0.88" />
            <ellipse cx="0" cy="18" rx="3.8" ry="10" transform="rotate(-10 0 18)" fill="#FFFFFF" fillOpacity="0.85" />
          </g>

          {/* Right Kashful tuft */}
          <g transform="translate(1364, 338)">
            <path d="M22 64Q26 36 16 10" stroke="#059669" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M10 64Q6 38 -2 16" stroke="#059669" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M32 64Q38 40 34 20" stroke="#10B981" strokeWidth="1.3" strokeLinecap="round" />
            <ellipse cx="15" cy="10" rx="4.5" ry="12" transform="rotate(-14 15 10)" fill="#FFFFFF" fillOpacity="0.9" />
            <ellipse cx="-3" cy="16" rx="4" ry="10.5" transform="rotate(-24 -3 16)" fill="#F8FAFC" fillOpacity="0.88" />
            <ellipse cx="34" cy="20" rx="3.8" ry="10" transform="rotate(10 34 20)" fill="#FFFFFF" fillOpacity="0.85" />
          </g>
        </g>
      </svg>

      {/* 4. Soft airy sky veil over upper-left copy area to guarantee razor-sharp Bengali text legibility */}
      <div className="bangla-hero-copy-veil absolute inset-y-0 left-0 w-full lg:w-[56%] bg-gradient-to-r from-[#EFF6FF]/85 via-[#F0F7FF]/62 to-transparent" />
    </div>
  );
}
