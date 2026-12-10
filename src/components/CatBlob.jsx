import React from 'react';

/**
 * Shared SVG <defs> for the hand-drawn MS-Paint ink wobble & soft airbrush FX.
 */
export function CatBlobDefs({ idPrefix = 'cb', wobble = 2.8 }) {
  return (
    <defs>
      <filter id={`${idPrefix}-wobble`} x="-12%" y="-12%" width="124%" height="124%">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.03"
          numOctaves="2"
          seed="7"
          result="noise"
        />
        <feDisplacementMap
          in="SourceGraphic"
          in2="noise"
          scale={wobble}
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>
      <radialGradient id={`${idPrefix}-strain`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#9e92db" stopOpacity="0.8" />
        <stop offset="65%" stopColor="#b9aee8" stopOpacity="0.42" />
        <stop offset="100%" stopColor="#b9aee8" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${idPrefix}-blush`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#ff8fb1" stopOpacity="0.68" />
        <stop offset="100%" stopColor="#ff8fb1" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

/**
 * Hand-drawn Iranian Flag in the thick-outlined Cat-Blob doodle style
 */
export function IranFlag({ x = 112, y = -50, rotate = -14, scale = 1, animate = true }) {
  return (
    <g
      transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}
      className={animate ? 'flag-sway' : undefined}
      style={animate ? { transformOrigin: `${x}px ${y}px` } : undefined}
    >
      {/* Wooden Flagpole */}
      <rect
        x="-7"
        y="-120"
        width="14"
        height="160"
        rx="6"
        fill="#d9a679"
        stroke="#000000"
        strokeWidth="8"
      />
      <circle cx="0" cy="-124" r="10.5" fill="#f0c99d" stroke="#000000" strokeWidth="8" />

      {/* Waving Tricolor Flag Cloth */}
      <g transform="translate(8, -114)">
        {/* Green Stripe */}
        <path
          d="M 0 0 Q 34 -8, 68 0 Q 100 7, 126 0 L 126 28 Q 100 35, 68 28 Q 34 20, 0 28 Z"
          fill="#239f40"
        />
        {/* White Stripe */}
        <path
          d="M 0 28 Q 34 20, 68 28 Q 100 35, 126 28 L 126 57 Q 100 64, 68 57 Q 34 49, 0 57 Z"
          fill="#ffffff"
        />
        {/* Red Stripe */}
        <path
          d="M 0 57 Q 34 49, 68 57 Q 100 64, 126 57 L 126 85 Q 100 92, 68 85 Q 34 77, 0 85 Z"
          fill="#da0000"
        />
        {/* Lion and Sun (شیر و خورشید) Emblem centered in White Band */}
        <g transform="translate(63, 42.5)">
          {/* Rising Golden Sun & Rays */}
          <g stroke="#d99b00" strokeWidth="1.9" strokeLinecap="round">
            <line x1="-1" y1="-11" x2="-1" y2="-15.5" />
            <line x1="-8" y1="-9" x2="-11.5" y2="-12.5" />
            <line x1="6" y1="-9" x2="9.5" y2="-12.5" />
            <line x1="-12" y1="-3.5" x2="-16" y2="-5" />
            <line x1="10" y1="-3.5" x2="14" y2="-5" />
          </g>
          <path d="M -9 -2 A 8.5 8.5 0 0 1 7 -2 Z" fill="#f2b705" stroke="#b87d00" strokeWidth="1.4" />

          {/* Tiny Pahlavi Crown above Sun */}
          <path
            d="M -5.5 -14.5 L -4.5 -18.5 L -1 -16.5 L 2.5 -18.5 L 3.5 -14.5 Z"
            fill="#f2b705"
            stroke="#9c6900"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />

          {/* Stylized Walking Lion holding Raised Scimitar Sword */}
          {/* Tail curling up */}
          <path
            d="M 10 3 C 16 1, 17 -6, 13 -8"
            fill="none"
            stroke="#b87d00"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Body */}
          <path
            d="M -9 3 C -7 -2, 6 -2, 11 2 C 12 6, 8 8, 4 7 L -7 7 Z"
            fill="#e6a800"
            stroke="#9c6900"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {/* Mane & Head */}
          <circle cx="-10" cy="0.5" r="4.8" fill="#d99b00" stroke="#9c6900" strokeWidth="1.5" />
          {/* Legs */}
          <path
            d="M -8 7 L -10 12.5 M -3 7 L -2 12.5 M 5 7 L 4 12.5 M 9 6.5 L 11.5 12.5"
            stroke="#9c6900"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          {/* Raised Front Paw + Curved Scimitar Sword */}
          <path
            d="M -12 2.5 L -17 -2.5"
            stroke="#9c6900"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <path
            d="M -17 -2.5 C -20 -9, -15 -14.5, -10 -15.5"
            fill="none"
            stroke="#b87d00"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Baseline under paws */}
          <line x1="-13" y1="13" x2="14" y2="13" stroke="#9c6900" strokeWidth="1.6" strokeLinecap="round" />
        </g>
        {/* Signature Thick Black Outline */}
        <path
          d="M 0 0 Q 34 -8, 68 0 Q 100 7, 126 0 L 126 85 Q 100 92, 68 85 Q 34 77, 0 85 Z"
          fill="none"
          stroke="#000000"
          strokeWidth="8.5"
          strokeLinejoin="round"
        />
      </g>
    </g>
  );
}

/**
 * Hand-drawn Pastel Christmas Tree with lineless ornaments & thick-outlined golden star
 */
export function ChristmasTree({ x = 0, y = 0, scale = 1 }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Trunk */}
      <rect
        x="-18"
        y="66"
        width="36"
        height="34"
        rx="6"
        fill="#d4a373"
        stroke="#000000"
        strokeWidth="9"
        strokeLinejoin="round"
      />
      {/* Bottom Tier */}
      <path
        d="M -78 72 L -34 10 L 34 10 L 78 72 Q 0 80, -78 72 Z"
        fill="#c7f2a4"
        stroke="#000000"
        strokeWidth="9.5"
        strokeLinejoin="round"
      />
      {/* Middle Tier */}
      <path
        d="M -62 24 L -24 -34 L 24 -34 L 62 24 Q 0 32, -62 24 Z"
        fill="#d8f8ba"
        stroke="#000000"
        strokeWidth="9.5"
        strokeLinejoin="round"
      />
      {/* Top Tier */}
      <path
        d="M -44 -20 L 0 -86 L 44 -20 Q 0 -12, -44 -20 Z"
        fill="#e2f8b8"
        stroke="#000000"
        strokeWidth="9.5"
        strokeLinejoin="round"
      />
      {/* Lineless Pastel & Iran-accent Ornaments */}
      <circle cx="-28" cy="52" r="8.5" fill="#ff9ebb" />
      <circle cx="24" cy="48" r="8.5" fill="#b5daff" />
      <circle cx="-4" cy="36" r="7.5" fill="#da0000" />
      <circle cx="-22" cy="4" r="8" fill="#ffd166" />
      <circle cx="20" cy="8" r="8" fill="#b8a9e8" />
      <circle cx="0" cy="-36" r="7.5" fill="#239f40" />
      <circle cx="-16" cy="-42" r="6" fill="#ffb6d0" />
      <circle cx="15" cy="-38" r="6" fill="#ffffff" />

      {/* Chunky Golden Star */}
      <path
        d="M 0 -116 L 8 -96 L 29 -94 L 13 -80 L 18 -60 L 0 -71 L -18 -60 L -13 -80 L -29 -94 L -8 -96 Z"
        fill="#ffd166"
        stroke="#000000"
        strokeWidth="7.5"
        strokeLinejoin="round"
      />
    </g>
  );
}

/**
 * Festive Pastel Fairy Lights Garland Banner
 */
export function FairyLights() {
  const bulbs = [
    { x: 60, y: 26, color: '#b5daff', r: -10 },
    { x: 150, y: 36, color: '#ffe2ec', r: 8 },
    { x: 245, y: 22, color: '#239f40', r: -6 },
    { x: 340, y: 34, color: '#ffd166', r: 10 },
    { x: 435, y: 24, color: '#da0000', r: -8 },
    { x: 530, y: 36, color: '#e2f8b8', r: 6 },
    { x: 625, y: 22, color: '#b8a9e8', r: -10 },
    { x: 720, y: 35, color: '#b5daff', r: 8 },
    { x: 815, y: 24, color: '#ffe2ec', r: -6 },
    { x: 910, y: 34, color: '#ffd166', r: 10 },
    { x: 1005, y: 23, color: '#239f40', r: -8 },
    { x: 1100, y: 34, color: '#da0000', r: 6 },
  ];

  return (
    <div className="fairy-lights-wrap" aria-hidden="true">
      <svg viewBox="0 0 1160 62" preserveAspectRatio="none" className="fairy-lights-svg">
        <path
          d="M 0 14 Q 145 48, 290 16 T 580 18 T 870 16 T 1160 18"
          fill="none"
          stroke="#111111"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {bulbs.map((b, i) => (
          <g key={i} transform={`translate(${b.x}, ${b.y}) rotate(${b.r})`}>
            <rect x="-4" y="-6" width="8" height="7" rx="2" fill="#111111" />
            <ellipse
              cx="0"
              cy="9"
              rx="8.5"
              ry="11"
              fill={b.color}
              stroke="#111111"
              strokeWidth="2.8"
              className={i % 2 === 0 ? 'bulb-glow-a' : 'bulb-glow-b'}
            />
            <circle cx="-2.5" cy="6" r="2.2" fill="#ffffff" opacity="0.8" />
          </g>
        ))}
      </svg>
    </div>
  );
}

/**
 * Chunky hand-drawn Christmas Gift Box
 */
export function GiftBox({
  x = 0,
  y = 0,
  scale = 1,
  boxColor = '#ffe2ec',
  ribbonColor = '#d62828',
  rotate = 0,
}) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      <rect
        x="-38"
        y="-28"
        width="76"
        height="64"
        rx="9"
        fill={boxColor}
        stroke="#000000"
        strokeWidth="9"
        strokeLinejoin="round"
      />
      <rect
        x="-10"
        y="-28"
        width="20"
        height="64"
        fill={ribbonColor}
        stroke="#000000"
        strokeWidth="6.5"
      />
      <rect
        x="-44"
        y="-42"
        width="88"
        height="22"
        rx="7"
        fill={boxColor}
        stroke="#000000"
        strokeWidth="9"
        strokeLinejoin="round"
      />
      <rect
        x="-10"
        y="-42"
        width="20"
        height="22"
        fill={ribbonColor}
        stroke="#000000"
        strokeWidth="6.5"
      />
      <ellipse
        cx="-16"
        cy="-52"
        rx="16"
        ry="10"
        transform="rotate(-18 -16 -52)"
        fill={ribbonColor}
        stroke="#000000"
        strokeWidth="7"
      />
      <ellipse
        cx="16"
        cy="-52"
        rx="16"
        ry="10"
        transform="rotate(18 16 -52)"
        fill={ribbonColor}
        stroke="#000000"
        strokeWidth="7"
      />
      <circle cx="0" cy="-47" r="7" fill={ribbonColor} stroke="#000000" strokeWidth="6" />
    </g>
  );
}

/**
 * Light-gray hand-drawn annotation + curved arrow (like "her parents" in reference image 1)
 */
export function GrayAnnotation({
  text,
  x = 430,
  y = 140,
  rotate = 6,
  arrowDir = 'left',
}) {
  return (
    <g opacity="0.68">
      <text
        x={x}
        y={y}
        textAnchor="middle"
        transform={`rotate(${rotate} ${x} ${y})`}
        fontFamily="Vazirmatn, Fredoka, Calibri, sans-serif"
        fontSize="19"
        fontWeight="700"
        fill="#94a3b8"
      >
        {text}
      </text>
      {arrowDir === 'left' ? (
        <g
          stroke="#adb5c2"
          strokeWidth="4.5"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d={`M ${x - 24} ${y + 12} Q ${x - 52} ${y + 20}, ${x - 58} ${y + 44}`} />
          <path d={`M ${x - 67} ${y + 34} L ${x - 58} ${y + 46} L ${x - 46} ${y + 37}`} />
        </g>
      ) : (
        <g
          stroke="#adb5c2"
          strokeWidth="4.5"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d={`M ${x + 24} ${y + 12} Q ${x + 52} ${y + 20}, ${x + 58} ${y + 44}`} />
          <path d={`M ${x + 46} ${y + 37} L ${x + 58} ${y + 46} L ${x + 67} ${y + 34}`} />
        </g>
      )}
    </g>
  );
}

function Face({ expr = 'neutral', cx = 0, cy = -52 }) {
  const stroke = '#000000';
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      {expr === 'neutral' && (
        <>
          <circle cx="-34" cy="-4" r="6" fill={stroke} />
          <circle cx="34" cy="-4" r="6" fill={stroke} />
          <path
            d="M -11 2 Q -5 10, 0 2 Q 5 10, 11 2"
            fill="none"
            stroke={stroke}
            strokeWidth="7.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="0" cy="-2" r="4.5" fill={stroke} />
        </>
      )}

      {expr === 'happy' && (
        <>
          <circle cx="-34" cy="-14" r="6" fill={stroke} />
          <circle cx="34" cy="-14" r="6" fill={stroke} />
          <circle cx="0" cy="-10" r="5" fill={stroke} />
          <path
            d="M -36 0 L 36 0 C 32 30, -32 30, -36 0 Z"
            fill="#5a1e28"
            stroke={stroke}
            strokeWidth="8"
            strokeLinejoin="round"
          />
          <path d="M -19 14 Q 0 2, 20 14 Q 0 24, -19 14 Z" fill="#f29cb0" />
        </>
      )}

      {expr === 'excited' && (
        <>
          <circle cx="-36" cy="-8" r="6" fill={stroke} />
          <circle cx="36" cy="-12" r="6" fill={stroke} />
          <path
            d="M -14 -4 Q -7 6, 0 -4 Q 7 6, 14 -4"
            fill="none"
            stroke={stroke}
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M -10 2 C -12 34, 12 34, 10 2 Z"
            fill="#f4a2b2"
            stroke={stroke}
            strokeWidth="8"
            strokeLinejoin="round"
          />
        </>
      )}

      {expr === 'annoyed' && (
        <>
          <line x1="-38" y1="-16" x2="-22" y2="-10" stroke={stroke} strokeWidth="7" strokeLinecap="round" />
          <line x1="38" y1="-16" x2="22" y2="-10" stroke={stroke} strokeWidth="7" strokeLinecap="round" />
          <circle cx="-30" cy="0" r="5.5" fill={stroke} />
          <circle cx="30" cy="0" r="5.5" fill={stroke} />
          <path d="M -12 6 Q 0 -2, 12 6" fill="none" stroke={stroke} strokeWidth="9" strokeLinecap="round" />
        </>
      )}

      {expr === 'crying' && (
        <>
          <ellipse cx="-26" cy="4" rx="11" ry="8" fill="#a8d8ff" opacity="0.88" />
          <ellipse cx="26" cy="4" rx="11" ry="8" fill="#a8d8ff" opacity="0.88" />
          <circle cx="-28" cy="-4" r="10" fill={stroke} />
          <circle cx="28" cy="-4" r="10" fill={stroke} />
          <circle cx="-31" cy="-8" r="3.8" fill="#ffffff" />
          <circle cx="-24" cy="-1" r="2.2" fill="#ffffff" />
          <circle cx="25" cy="-8" r="3.8" fill="#ffffff" />
          <circle cx="32" cy="-1" r="2.2" fill="#ffffff" />
          <path d="M -12 10 Q 0 0, 12 10" fill="none" stroke={stroke} strokeWidth="8" strokeLinecap="round" />
        </>
      )}

      {expr === 'shocked' && (
        <>
          <circle cx="-34" cy="-6" r="6" fill={stroke} />
          <circle cx="34" cy="-6" r="6" fill={stroke} />
          <ellipse cx="0" cy="4" rx="15" ry="11" fill="#f29cb0" stroke={stroke} strokeWidth="8" />
        </>
      )}

      {expr === 'wink' && (
        <>
          <circle cx="-34" cy="-4" r="6" fill={stroke} />
          <path
            d="M 24 -4 Q 34 -14, 44 -4"
            fill="none"
            stroke={stroke}
            strokeWidth="7.5"
            strokeLinecap="round"
          />
          <path
            d="M -11 2 Q -5 10, 0 2 Q 5 10, 11 2"
            fill="none"
            stroke={stroke}
            strokeWidth="7.5"
            strokeLinecap="round"
          />
        </>
      )}
    </g>
  );
}

/**
 * Core Cat-Blob Character Component
 */
export function CatBlob({
  color = '#b5daff',
  expr = 'neutral',
  pose = 'idle',
  acc = 'none',
  scarf = false,
  fx = 'none',
  x = 0,
  y = 0,
  scale = 1,
  flip = false,
  idPrefix = 'cb',
}) {
  const stroke = '#000000';
  const sw = 11;

  // Special tribute pose: Pink cat squished under giant stack of Christmas gifts
  if (pose === 'under-gifts') {
    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`}>
        <path
          d="M 18 76 C 32 124, 76 138, 86 114 C 94 94, 72 76, 52 68 Z"
          fill={color}
          stroke={stroke}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
        <path
          d="M -98 -64 L -94 -102 L -52 -86 L -18 -108 L 18 -82 C 62 -72, 94 -24, 118 48 C 122 64, 112 74, 100 64 C 94 76, 82 76, 76 64 L -28 80 C -34 94, -48 96, -54 84 C -62 96, -74 96, -80 84 C -92 92, -102 82, -98 66 L -116 -14 Z"
          fill={color}
          stroke={stroke}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
        <ellipse cx="-24" cy="-50" rx="64" ry="34" fill={`url(#${idPrefix}-strain)`} />
        <Face expr={expr} cx={-24} cy={-48} />

        {/* Lineless pink bow */}
        <g transform="translate(14, -80) rotate(24)">
          <ellipse cx="-14" cy="0" rx="14" ry="10" fill="#ffb6d0" />
          <ellipse cx="14" cy="0" rx="14" ry="10" fill="#ffb6d0" />
          <circle cx="0" cy="0" r="7" fill="#ffa3c4" />
        </g>

        <GiftBox x={-52} y={-2} scale={0.92} boxColor="#e2f8b8" ribbonColor="#d62828" rotate={-10} />
        <GiftBox x={44} y={2} scale={0.95} boxColor="#b5daff" ribbonColor="#239f40" rotate={11} />
        <GiftBox x={-2} y={-14} scale={1.08} boxColor="#fff5d6" ribbonColor="#da0000" rotate={-3} />
      </g>
    );
  }

  return (
    <g transform={`translate(${x}, ${y}) scale(${flip ? -scale : scale}, ${scale})`}>
      {/* 1. Stubby Rounded Tail */}
      <path
        d="M -92 48 C -132 45, -148 16, -124 2 C -106 -8, -88 14, -84 26 Z"
        fill={color}
        stroke={stroke}
        strokeWidth={sw}
        strokeLinejoin="round"
        strokeLinecap="round"
      />

      {/* 2. Main Trapezoid Body + Pointed Ears + 3-Toe Scalloped Feet */}
      <path
        d="
          M -68 -96
          L -58 -144
          L -18 -114
          Q 4 -119, 26 -113
          L 62 -146
          L 72 -92
          C 88 -58, 96 6, 98 76
          C 98 94, 86 102, 76 92
          C 68 103, 56 103, 49 92
          C 41 101, 30 98, 28 84
          L -32 84
          C -34 98, -45 101, -53 92
          C -60 103, -72 103, -80 92
          C -90 102, -102 94, -100 76
          C -96 6, -86 -56, -68 -96
          Z"
        fill={color}
        stroke={stroke}
        strokeWidth={sw}
        strokeLinejoin="round"
        strokeLinecap="round"
      />

      {/* 3. Cheek Fluff / Whiskers */}
      <path
        d="M -83 -42 C -96 -46, -96 -34, -84 -32 C -96 -30, -96 -18, -83 -20"
        fill="none"
        stroke={stroke}
        strokeWidth={sw - 1}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 81 -46 C 95 -50, 95 -38, 83 -36 C 96 -34, 95 -22, 82 -24"
        fill="none"
        stroke={stroke}
        strokeWidth={sw - 1}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* 4. Airbrush FX */}
      {fx === 'strain' && (
        <ellipse cx="2" cy="-52" rx="68" ry="42" fill={`url(#${idPrefix}-strain)`} />
      )}
      {fx === 'blush' && (
        <>
          <ellipse cx="-44" cy="-34" rx="22" ry="13" fill={`url(#${idPrefix}-blush)`} />
          <ellipse cx="46" cy="-34" rx="22" ry="13" fill={`url(#${idPrefix}-blush)`} />
        </>
      )}

      {/* Optional Cozy Iran-Tricolor Winter Scarf */}
      {scarf && (
        <g>
          <path
            d="M -80 -10 Q 0 12, 82 -10 L 84 12 Q 0 32, -82 12 Z"
            fill="#239f40"
            stroke={stroke}
            strokeWidth="8"
            strokeLinejoin="round"
          />
          <path
            d="M -78 1 Q 0 20, 80 1 L 80 9 Q 0 28, -78 9 Z"
            fill="#ffffff"
          />
          <path
            d="M 28 8 L 56 4 L 66 56 L 34 60 Z"
            fill="#da0000"
            stroke={stroke}
            strokeWidth="8"
            strokeLinejoin="round"
          />
        </g>
      )}

      {/* 5. Arms / Pose */}
      {pose === 'idle' && (
        <>
          <path
            d="M -82 -10 C -112 12, -118 42, -96 46 C -84 48, -76 38, -74 30"
            fill={color}
            stroke={stroke}
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 84 -6 C 114 14, 118 42, 96 46 C 84 48, 78 36, 76 28"
            fill={color}
            stroke={stroke}
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}

      {pose === 'resting' && (
        <>
          <path
            d="M -62 6 C -64 32, -56 42, -46 32 C -40 42, -30 42, -26 30 C -20 40, -10 34, -12 10"
            fill={color}
            stroke={stroke}
            strokeWidth={sw - 1}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 22 10 C 20 34, 30 40, 36 30 C 40 42, 50 42, 56 32 C 66 42, 74 32, 72 6"
            fill={color}
            stroke={stroke}
            strokeWidth={sw - 1}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}

      {pose === 'raise-flag' && (
        <>
          <path
            d="M -78 14 C -58 28, -42 26, -34 14"
            fill="none"
            stroke={stroke}
            strokeWidth={sw - 1}
            strokeLinecap="round"
          />
          <path
            d="M 82 -12 C 108 -34, 122 -52, 110 -66 C 100 -76, 86 -62, 76 -46"
            fill={color}
            stroke={stroke}
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <IranFlag x={112} y={-50} rotate={-14} scale={1.02} />
        </>
      )}

      {pose === 'holding-gift' && (
        <>
          <GiftBox x={2} y={36} scale={0.95} boxColor="#fff5d6" ribbonColor="#d62828" rotate={-4} />
          <path
            d="M -74 8 C -56 28, -36 32, -26 20"
            fill="none"
            stroke={stroke}
            strokeWidth={sw}
            strokeLinecap="round"
          />
          <path
            d="M 76 8 C 58 28, 38 32, 28 20"
            fill="none"
            stroke={stroke}
            strokeWidth={sw}
            strokeLinecap="round"
          />
        </>
      )}

      {pose === 'thumbs' && (
        <>
          <path
            d="M -84 -6 C -112 12, -112 36, -92 38"
            fill={color}
            stroke={stroke}
            strokeWidth={sw}
            strokeLinecap="round"
          />
          <path
            d="M 84 -16 C 110 -24, 128 -36, 134 -56 C 138 -70, 152 -66, 150 -48 C 160 -42, 156 -22, 140 -16 C 122 -8, 102 6, 88 18"
            fill={color}
            stroke={stroke}
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}

      {/* 6. Face */}
      <Face expr={expr} cx={0} cy={-52} />

      {/* 7. Accessories */}
      {(acc === 'pink-bow' || acc === 'santa-and-bow') && (
        <g transform="translate(56, -110) rotate(22)">
          <ellipse cx="-16" cy="-4" rx="16" ry="11" fill="#ffb6d0" />
          <ellipse cx="16" cy="-4" rx="16" ry="11" fill="#ffb6d0" />
          <path d="M -6 4 L -16 24 L -2 18 Z" fill="#ffb6d0" />
          <path d="M 6 4 L 16 24 L 2 18 Z" fill="#ffb6d0" />
          <circle cx="0" cy="-2" r="8" fill="#ffa3c4" />
        </g>
      )}

      {acc === 'purple-bow' && (
        <g transform="translate(2, -116) rotate(-4)">
          <ellipse cx="-18" cy="0" rx="18" ry="13" fill="#b8a9e8" />
          <ellipse cx="18" cy="0" rx="18" ry="13" fill="#b8a9e8" />
          <circle cx="0" cy="0" r="9" fill="#a594de" />
        </g>
      )}

      {(acc === 'santa-hat' || acc === 'santa-and-bow') && (
        <g transform="translate(-38, -126) rotate(-18)">
          <path
            d="M -52 18 C -46 -42, 8 -58, 48 -14 C 18 -2, -16 6, -52 18 Z"
            fill="#d62828"
            stroke={stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <path
            d="M -52 18 C -64 36, -68 54, -56 64"
            fill="none"
            stroke={stroke}
            strokeWidth={sw}
            strokeLinecap="round"
          />
          <rect
            x="-56"
            y="-4"
            width="110"
            height="28"
            rx="14"
            fill="#ffffff"
            stroke={stroke}
            strokeWidth={sw}
          />
          <circle cx="-58" cy="64" r="14" fill="#ffffff" stroke={stroke} strokeWidth={sw - 1} />
        </g>
      )}

      {/* 8. Floating FX */}
      {fx === 'hearts' && (
        <>
          <path
            d="M -112 -106 C -112 -120, -94 -120, -94 -106 C -94 -120, -76 -120, -76 -106 C -76 -90, -94 -80, -94 -76 C -94 -80, -112 -90, -112 -106 Z"
            fill="#ff9ebb"
            transform="rotate(-14 -94 -96)"
          />
          <path
            d="M 92 -124 C 92 -134, 104 -134, 104 -124 C 104 -134, 116 -134, 116 -124 C 116 -112, 104 -105, 104 -102 C 104 -105, 92 -112, 92 -124 Z"
            fill="#ffb6d0"
            transform="rotate(16 104 -116)"
          />
        </>
      )}

      {fx === 'sparkles' && (
        <g fill="#ffd166" stroke="#000000" strokeWidth="4" strokeLinejoin="round">
          <path d="M -110 -120 L -104 -104 L -88 -98 L -104 -92 L -110 -76 L -116 -92 L -132 -98 L -116 -104 Z" />
          <path
            d="M 110 -140 L 114 -129 L 125 -125 L 114 -121 L 110 -110 L 106 -121 L 95 -125 L 106 -129 Z"
            fill="#b5daff"
          />
        </g>
      )}
    </g>
  );
}
