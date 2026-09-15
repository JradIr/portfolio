const paths = {
  hero: `M-48 198
         C 260 118 470 286 720 208
         C 980 128 1190 278 1488 188
         L 1488 268
         C 1190 358 980 208 720 288
         C 470 366 260 198 -48 278
         Z`,
  about: `M-48 160
          C 250 70 490 280 720 170
          C 970 50 1210 260 1488 150
          L 1488 280
          C 1210 390 970 180 720 300
          C 490 410 250 200 -48 290
          Z`,
  contact: `M-48 190
            C 230 300 470 80 720 200
            C 980 320 1220 90 1488 210
            L 1488 340
            C 1220 220 980 450 720 330
            C 470 210 230 430 -48 320
            Z`,
}

export default function CheckBand({ id, variant = 'hero' }) {
  const patternId = `${id}-pattern`
  const fadeId = `${id}-fade`
  const maskId = `${id}-mask`
  const edge = variant === 'hero' ? 0.16 : 0.04

  return (
    <svg
      className={`check-band check-band--${variant}`}
      viewBox="0 0 1440 420"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <pattern
          id={patternId}
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-8)"
        >
          <rect width="24" height="24" fill="transparent" />
          <rect width="12" height="12" fill="var(--accent)" />
          <rect x="12" y="12" width="12" height="12" fill="var(--accent)" />
        </pattern>
        <linearGradient
          id={fadeId}
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2="1440"
          y2="0"
        >
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset={edge} stopColor="#fff" stopOpacity="1" />
          <stop offset={1 - edge} stopColor="#fff" stopOpacity="1" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={maskId}>
          <rect x="-48" y="0" width="1536" height="420" fill={`url(#${fadeId})`} />
        </mask>
      </defs>
      <path
        fill={`url(#${patternId})`}
        mask={`url(#${maskId})`}
        d={paths[variant]}
      />
    </svg>
  )
}
