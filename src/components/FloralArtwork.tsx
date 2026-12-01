import { motion, useReducedMotion } from 'motion/react';

/**
 * Watercolor-etched vintage dusty rose cluster with layered petals,
 * subtle sepia ink linework, and sage-sepia foliage.
 */
function VintageRose({
  x = 0,
  y = 0,
  scale = 1,
  rotate = 0,
}: {
  x?: number;
  y?: number;
  scale?: number;
  rotate?: number;
}) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      {/* Delicate veined leaves */}
      <g opacity="0.82">
        <path
          d="M-3 2 C-16 -10 -27 -4 -28 6 C-18 10 -9 6 -3 2 Z"
          fill="#9E9382"
          fillOpacity="0.48"
          stroke="#6A5247"
          strokeWidth="0.65"
        />
        <path d="M-4 2 C-12 0 -19 2 -25 5" stroke="#6A5247" strokeWidth="0.45" />
        <path
          d="M3 1 C17 -11 28 -5 29 5 C19 9 9 5 3 1 Z"
          fill="#A89C8B"
          fillOpacity="0.45"
          stroke="#6A5247"
          strokeWidth="0.65"
        />
        <path d="M4 1 C12 -1 20 1 26 4" stroke="#6A5247" strokeWidth="0.45" />
        <path
          d="M-1 6 C-11 18 -4 28 5 29 C8 19 4 11 -1 6 Z"
          fill="#948877"
          fillOpacity="0.42"
          stroke="#6A5247"
          strokeWidth="0.6"
        />
      </g>

      {/* Outer scalloped rose petals */}
      <path
        d="M-12 -4 C-15 -13 -3 -18 5 -13 C13 -16 18 -6 14 3 C17 11 8 17 -1 14 C-10 17 -17 9 -12 -4 Z"
        fill="#E5B6B4"
        stroke="#7D4A48"
        strokeWidth="0.7"
      />
      {/* Mid petal folds */}
      <path
        d="M-9 -2 C-10 -10 1 -13 8 -7 C12 -1 10 8 2 10 C-5 12 -12 5 -9 -2 Z"
        fill="#DB9E9C"
        stroke="#774140"
        strokeWidth="0.65"
      />
      <path
        d="M-6 4 C-3 9 5 9 8 3 C5 6 -2 6 -6 4 Z"
        fill="#C98382"
        opacity="0.55"
      />
      {/* Inner spiral petals */}
      <path
        d="M-5 -2 C-5 -7 3 -8 6 -3 C7 2 3 6 -2 5 C-6 5 -7 1 -5 -2 Z"
        fill="#CE8988"
        stroke="#6E3837"
        strokeWidth="0.6"
      />
      <path
        d="M-2.8 -1.2 C-3 -4.2 2 -4.5 3.3 -1.8 C4.2 0.8 1.6 3.4 -0.8 2.8 C-2.6 2.3 -3.1 0.5 -2.8 -1.2 Z"
        fill="#B66B6C"
        stroke="#632F2E"
        strokeWidth="0.55"
      />
      {/* Soft highlight rim */}
      <path
        d="M-6 -7 C-2 -10 4 -9 7 -5"
        stroke="#F6DFDD"
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.7"
      />
    </g>
  );
}

function RoseBud({
  x = 0,
  y = 0,
  rotate = 0,
  scale = 0.7,
}: {
  x?: number;
  y?: number;
  rotate?: number;
  scale?: number;
}) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      <path
        d="M0 10 C-6 4 -6 -5 0 -10 C6 -5 6 4 0 10 Z"
        fill="#E3B0AE"
        stroke="#754644"
        strokeWidth="0.75"
      />
      <path
        d="M-3.2 8 C-1.5 1 0 -4 0 -9 C2 -3 2.4 3 3.2 8"
        fill="#C88281"
        stroke="#754644"
        strokeWidth="0.55"
      />
      <path
        d="M-5 7 C-2.5 11 2.5 11 5 7 C2 9 -2 9 -5 7 Z"
        fill="#8E7F6E"
        stroke="#634E44"
        strokeWidth="0.7"
      />
    </g>
  );
}

function VineLeaf({
  x,
  y,
  rotate,
  rx = 7,
  ry = 3.2,
}: {
  x: number;
  y: number;
  rotate: number;
  rx?: number;
  ry?: number;
}) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate})`}>
      <ellipse
        cx="0"
        cy="0"
        rx={rx}
        ry={ry}
        fill="#9F9280"
        fillOpacity="0.45"
        stroke="#6B5449"
        strokeWidth="0.6"
      />
      <line x1={-rx * 0.75} y1="0" x2={rx * 0.75} y2="0" stroke="#6B5449" strokeWidth="0.45" />
    </g>
  );
}

/**
 * Full ornamental vintage floral & classical fountain frame matching the reference video (00:30 - 00:54).
 */
export function VintageFloralFrame({ showFountain = true }: { showFountain?: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {showFountain ? (
        <>
          <img
            src="/assets/bg/scene_floral_fountain.png"
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-bottom"
          />
          <div
            className="animate-water pointer-events-none absolute bottom-[14%] left-[14%] h-[16%] w-[18%] rounded-full opacity-45 blur-[2px]"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(255,255,255,0.65) 0%, rgba(220,232,238,0.2) 60%, transparent 100%)',
            }}
          />
        </>
      ) : (
        <svg
          className="h-full w-full"
          viewBox="0 0 800 1320"
          preserveAspectRatio="none"
          fill="none"
        >
          <rect
            x="16"
            y="16"
            width="768"
            height="1288"
            rx="12"
            stroke="#B59B86"
            strokeWidth="1.2"
            strokeOpacity="0.68"
          />
          <rect
            x="24"
            y="24"
            width="752"
            height="1272"
            rx="8"
            stroke="#C9B29E"
            strokeWidth="0.85"
            strokeOpacity="0.58"
          />
        </svg>
      )}
    </div>
  );
}

/**
 * Detailed vintage tiered stone water fountain surrounded by dusty-rose blossoms.
 */
export function ClassicalFountain() {
  return (
    <div className="pointer-events-none absolute bottom-1 left-0 z-0 w-[180px] opacity-95 sm:w-[235px] md:w-[255px]">
      <svg viewBox="0 0 300 320" fill="none" className="h-auto w-full">
        <defs>
          <linearGradient id="stoneBody" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#D7BFA9" />
            <stop offset="42%" stopColor="#F0E2D4" />
            <stop offset="78%" stopColor="#DEC7B2" />
            <stop offset="100%" stopColor="#C1A58E" />
          </linearGradient>
          <linearGradient id="waterPool" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#B8C1C6" stopOpacity="0.62" />
            <stop offset="100%" stopColor="#DFDDD8" stopOpacity="0.88" />
          </linearGradient>
        </defs>

        {/* Ground shadow */}
        <ellipse cx="122" cy="298" rx="114" ry="15" fill="#8C6F5B" fillOpacity="0.16" />

        {/* Rose sprays behind fountain */}
        <path d="M98 205 C140 165 182 145 224 142" stroke="#6A5347" strokeWidth="1.15" />
        <path d="M168 242 C210 218 242 214 274 222" stroke="#6A5347" strokeWidth="1.05" />
        <VineLeaf x={148} y={168} rotate={-28} />
        <VineLeaf x={210} y={216} rotate={16} />
        <RoseBud x={225} y={140} rotate={62} scale={0.85} />
        <RoseBud x={265} y={219} rotate={80} scale={0.78} />
        <VintageRose x={182} y={178} scale={0.95} rotate={12} />

        {/* Pedestal */}
        <path
          d="M52 276 Q118 292 184 276 L192 292 Q118 308 44 292 Z"
          fill="url(#stoneBody)"
          stroke="#755A4E"
          strokeWidth="1.15"
        />
        {/* Large fluted basin */}
        <path
          d="M28 228 Q118 250 208 228 L194 270 Q118 289 42 270 Z"
          fill="url(#stoneBody)"
          stroke="#755A4E"
          strokeWidth="1.2"
        />
        {[58, 80, 102, 124, 146, 168, 186].map((fx) => (
          <path
            key={fx}
            d={`M${fx} 240 Q${fx} 258 ${fx - (fx - 118) * 0.08} 273`}
            stroke="#85695B"
            strokeWidth="0.85"
            strokeOpacity="0.52"
          />
        ))}
        <ellipse cx="118" cy="226" rx="94" ry="20" fill="#ECDCCA" stroke="#755A4E" strokeWidth="1.2" />
        <ellipse cx="118" cy="226" rx="82" ry="14.5" fill="url(#waterPool)" stroke="#8B766B" strokeWidth="0.75" />
        <ellipse cx="118" cy="227" rx="52" ry="7" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="0.9" />
        <ellipse cx="118" cy="228" rx="28" ry="3.8" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="0.8" />

        {/* Central carved column */}
        <path
          d="M106 226 L109 144 L127 144 L130 226 Z"
          fill="url(#stoneBody)"
          stroke="#755A4E"
          strokeWidth="1.1"
        />
        <ellipse cx="118" cy="186" rx="12" ry="4" fill="#E3CEBA" stroke="#755A4E" strokeWidth="0.85" />

        {/* Middle bowl */}
        <path
          d="M72 132 Q118 148 164 132 L152 150 Q118 161 84 150 Z"
          fill="url(#stoneBody)"
          stroke="#755A4E"
          strokeWidth="1.1"
        />
        <ellipse cx="118" cy="131" rx="48" ry="9.5" fill="#EBDAC9" stroke="#755A4E" strokeWidth="1.05" />

        {/* Upper stem & finial */}
        <path
          d="M111 131 L113 84 L123 84 L125 131 Z"
          fill="url(#stoneBody)"
          stroke="#755A4E"
          strokeWidth="1.05"
        />
        <path
          d="M99 78 Q118 87 137 78 L131 87 Q118 92 105 87 Z"
          fill="url(#stoneBody)"
          stroke="#755A4E"
          strokeWidth="1"
        />
        <path
          d="M112 76 C110 64 115 56 118 52 C121 56 126 64 124 76 Z"
          fill="url(#stoneBody)"
          stroke="#755A4E"
          strokeWidth="1"
        />

        {/* Animated shimmering cascading water */}
        <g className="animate-water">
          <path d="M118 50 Q112 34 108 48 Q104 64 103 78" stroke="#FFFFFF" strokeWidth="1.9" strokeOpacity="0.78" />
          <path d="M118 50 Q124 34 128 48 Q132 64 133 78" stroke="#FFFFFF" strokeWidth="1.9" strokeOpacity="0.78" />
          <path d="M76 135 Q68 175 68 224" stroke="#F8FAFC" strokeWidth="2.1" strokeOpacity="0.68" />
          <path d="M84 138 Q78 178 78 225" stroke="#DCE4E8" strokeWidth="1.3" strokeOpacity="0.55" />
          <path d="M160 135 Q168 175 168 224" stroke="#F8FAFC" strokeWidth="2.1" strokeOpacity="0.68" />
          <path d="M152 138 Q158 178 158 225" stroke="#DCE4E8" strokeWidth="1.3" strokeOpacity="0.55" />
        </g>

        {/* Lush dusty-rose flower clusters framing bottom-left base */}
        <VintageRose x={38} y={248} scale={1.18} rotate={-12} />
        <VintageRose x={24} y={282} scale={1.08} rotate={18} />
        <VintageRose x={66} y={288} scale={1.15} rotate={-6} />
        <VintageRose x={106} y={295} scale={0.9} rotate={12} />
        <VintageRose x={198} y={272} scale={1.12} rotate={-15} />
        <VintageRose x={34} y={196} scale={1.0} rotate={-22} />
        <RoseBud x={228} y={258} rotate={55} scale={0.8} />
      </svg>
    </div>
  );
}

/**
 * Two white doves flying & holding a rose garland at the top crest (matching 00:04).
 */
export function DovesWithGarland() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="pointer-events-none relative mx-auto flex w-full max-w-[340px] items-center justify-center py-1" aria-hidden="true">
      <motion.svg
        viewBox="0 0 360 112"
        fill="none"
        className="h-auto w-full drop-shadow-[0_4px_10px_rgba(92,52,48,0.14)]"
        animate={prefersReduced ? undefined : { y: [0, -4, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d="M126 56 Q180 96 234 56" stroke="#6F564A" strokeWidth="1.15" fill="none" />
        {[
          { x: 145, y: 70, r: 28 },
          { x: 162, y: 77, r: 12 },
          { x: 198, y: 77, r: -12 },
          { x: 215, y: 70, r: -28 },
        ].map((leaf, idx) => (
          <ellipse
            key={idx}
            cx={leaf.x}
            cy={leaf.y}
            rx="5.5"
            ry="2.6"
            transform={`rotate(${leaf.r} ${leaf.x} ${leaf.y})`}
            fill="#A69784"
            fillOpacity="0.65"
            stroke="#6E574B"
            strokeWidth="0.6"
          />
        ))}
        <VintageRose x={180} y={76} scale={0.72} rotate={0} />

        {/* Left White Dove */}
        <g transform="translate(22, 6)">
          <motion.path
            d="M66 44 C56 20 34 6 14 2 C25 18 35 32 54 46"
            fill="#FFFDF9"
            stroke="#D6C5B4"
            strokeWidth="0.8"
            animate={prefersReduced ? undefined : { rotate: [-4, 5, -4] }}
            transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '60px 44px' }}
          />
          <path
            d="M36 58 C46 51 63 45 78 46 C89 47 95 42 99 38 C102 42 101 47 97 50 C88 57 74 63 58 63 C48 63 39 66 28 70 C31 64 34 60 36 58 Z"
            fill="#FFFDF9"
            stroke="#CFC0B0"
            strokeWidth="0.8"
          />
          <path d="M100 41 L106 43 L100 44.5 Z" fill="#B89678" />
          <circle cx="96.5" cy="40.5" r="1.1" fill="#4A2C2A" />
        </g>

        {/* Right White Dove */}
        <g transform="translate(338, 6) scale(-1, 1)">
          <motion.path
            d="M66 44 C56 20 34 6 14 2 C25 18 35 32 54 46"
            fill="#FFFDF9"
            stroke="#D6C5B4"
            strokeWidth="0.8"
            animate={prefersReduced ? undefined : { rotate: [-4, 5, -4] }}
            transition={{ duration: 2.1, delay: 0.35, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '60px 44px' }}
          />
          <path
            d="M36 58 C46 51 63 45 78 46 C89 47 95 42 99 38 C102 42 101 47 97 50 C88 57 74 63 58 63 C48 63 39 66 28 70 C31 64 34 60 36 58 Z"
            fill="#FFFDF9"
            stroke="#CFC0B0"
            strokeWidth="0.8"
          />
          <path d="M100 41 L106 43 L100 44.5 Z" fill="#B89678" />
          <circle cx="96.5" cy="40.5" r="1.1" fill="#4A2C2A" />
        </g>
      </motion.svg>
    </div>
  );
}

/**
 * Embossed rose motif inside the dusty-rose wax seal.
 */
export function WaxSealRoseEmblem() {
  return (
    <svg viewBox="0 0 64 64" className="h-11 w-11 sm:h-13 sm:w-13" fill="none" aria-hidden="true">
      <circle cx="32" cy="32" r="27" stroke="#A86565" strokeOpacity="0.48" strokeWidth="1.2" />
      <circle cx="32" cy="32" r="23" stroke="#F8D8D7" strokeOpacity="0.6" strokeWidth="0.9" />
      <path
        d="M32 16 C40 16 46 22 46 30 C46 39 39 46 31 46 C23 46 18 39 18 31 C18 23 24 16 32 16 Z"
        fill="#D2908F"
        stroke="#9A5A5A"
        strokeWidth="1"
      />
      <path
        d="M25 27 C25 21 34 19 39 24 C43 28 41 37 33 39 C26 40 22 34 25 27 Z"
        fill="#DE9E9D"
        stroke="#9A5A5A"
        strokeWidth="0.9"
      />
      <path
        d="M28 28 C28 24 35 24 36 29 C37 33 33 36 29 35 C27 34 26 30 28 28 Z"
        fill="#EAB6B4"
        stroke="#9A5A5A"
        strokeWidth="0.8"
      />
      <path d="M30.5 29.5 C31 27.5 34 28 33.5 31 C33 32.5 30 32 30.5 29.5 Z" fill="#B67170" />
      <path d="M22 41 C17 42 15 39 16 36 C19 36 21 38 22 41 Z" fill="#C98786" stroke="#9A5A5A" strokeWidth="0.7" />
      <path d="M42 41 C47 42 49 39 48 36 C45 36 43 38 42 41 Z" fill="#C98786" stroke="#9A5A5A" strokeWidth="0.7" />
    </svg>
  );
}

/**
 * Repeatable botanical dusty-rose vine pattern for the scalloped envelope gatefold flaps.
 */
export function EnvelopeFloralPatternSVG({ idSuffix }: { idSuffix: string }) {
  const patternId = `rose-vine-${idSuffix}`;
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-90" aria-hidden="true">
      <defs>
        <pattern id={patternId} width="128" height="172" patternUnits="userSpaceOnUse">
          <path
            d="M34 0 C18 38 48 70 28 110 C14 138 36 160 34 172"
            stroke="#735A4F"
            strokeWidth="1.05"
            fill="none"
            strokeOpacity="0.62"
          />
          <path
            d="M94 0 C110 44 78 82 96 122 C108 144 92 162 94 172"
            stroke="#735A4F"
            strokeWidth="1.05"
            fill="none"
            strokeOpacity="0.62"
          />
          <path d="M31 48 C48 42 58 48 62 58" stroke="#735A4F" strokeWidth="0.8" fill="none" strokeOpacity="0.55" />
          <path d="M94 92 C74 86 68 94 62 104" stroke="#735A4F" strokeWidth="0.8" fill="none" strokeOpacity="0.55" />
          <VintageRose x={32} y={34} scale={0.62} rotate={-15} />
          <VintageRose x={96} y={84} scale={0.68} rotate={18} />
          <VintageRose x={30} y={136} scale={0.58} rotate={10} />
          <RoseBud x={62} y={58} rotate={110} scale={0.55} />
          <RoseBud x={62} y={104} rotate={-110} scale={0.55} />
          <RoseBud x={100} y={24} rotate={20} scale={0.5} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}

/**
 * Delicate gold-sepia ornamental separator flourish between card sections.
 */
export function OrnamentalDivider({ width = 180 }: { width?: number }) {
  return (
    <svg
      width={width}
      height="20"
      viewBox="0 0 180 20"
      fill="none"
      className="mx-auto my-2 opacity-80"
      aria-hidden="true"
    >
      <line x1="8" y1="10" x2="72" y2="10" stroke="#B8945F" strokeWidth="0.8" strokeOpacity="0.6" />
      <line x1="108" y1="10" x2="172" y2="10" stroke="#B8945F" strokeWidth="0.8" strokeOpacity="0.6" />
      <path d="M80 10 Q90 2 100 10 Q90 18 80 10 Z" stroke="#B8945F" strokeWidth="1" fill="#FAF3EA" />
      <circle cx="90" cy="10" r="2.2" fill="#C98C8B" />
      <circle cx="74" cy="10" r="1.3" fill="#B8945F" />
      <circle cx="106" cy="10" r="1.3" fill="#B8945F" />
    </svg>
  );
}
