// Small ink drawings for the home page project cards, in the same style as the
// demos on the Projects page: black lines on a highlighter colour.
const Art = ({ children }) => (
  <svg
    viewBox="0 0 280 140"
    className="w-full"
    fill="none"
    stroke="#000"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
)

const Tick = ({ x, y }) => (
  <>
    <circle cx={x} cy={y} r="8" fill="#000" />
    <path d={`M${x - 3.5} ${y}l2.5 3 4.5-5.5`} stroke="#fff" />
  </>
)

// A long policy document becomes a short checklist
export const InsuranceArt = () => (
  <Art>
    <rect x="42" y="14" width="76" height="100" rx="4" fill="#fff" />
    <path d="M34 24v94a6 6 0 006 6h68" />
    <path d="M54 32h34" strokeWidth="4" />
    <path d="M54 48h52M54 60h52M54 72h40M54 84h52M54 96h30" stroke="#9CA3AF" />
    <path d="M132 68h24M148 60l8 8-8 8" />
    <rect x="170" y="26" width="82" height="86" rx="8" fill="#fff" />
    <Tick x={188} y={46} />
    <Tick x={188} y={69} />
    <Tick x={188} y={92} />
    <path d="M204 46h34M204 69h26M204 92h34" />
  </Art>
)

// A checkout with one offer added to the order
export const CheckoutArt = () => (
  <Art>
    <rect x="62" y="10" width="156" height="120" rx="8" fill="#fff" />
    <rect x="76" y="22" width="20" height="20" rx="4" />
    <path d="M106 32h48M188 32h16" />
    <rect
      x="74"
      y="52"
      width="132"
      height="32"
      rx="6"
      fill="#FDE68A"
      strokeDasharray="5 5"
    />
    <path d="M92 62v12M86 68h12M108 68h40" />
    <rect x="172" y="60" width="26" height="16" rx="8" fill="#000" />
    <circle cx="190" cy="68" r="4.5" fill="#fff" stroke="none" />
    <rect x="74" y="96" width="132" height="22" rx="6" fill="#000" />
    <path d="M124 107h32" stroke="#fff" />
  </Art>
)

// One product leads to the next
export const RecommendationsArt = () => (
  <Art>
    <g transform="translate(0 9)">
      <rect x="18" y="34" width="68" height="76" rx="8" fill="#fff" />
      <path d="M36 62h26v16a8 8 0 01-8 8H44a8 8 0 01-8-8zM62 66h4a6 6 0 010 12h-4M44 54v-4M54 54v-4" />
      <path d="M34 98h36" stroke="#9CA3AF" />
      <rect x="106" y="34" width="68" height="76" rx="8" fill="#fff" />
      <path d="M128 70h24l-3 18h-18zM140 70V52M140 60c-9 0-12-5-12-10 8 0 12 4 12 10zM140 56c0-6 4-10 11-10 0 6-4 10-11 10z" />
      <path d="M122 98h36" stroke="#9CA3AF" />
      <rect x="194" y="34" width="68" height="76" rx="8" fill="#fff" />
      <path d="M210 54c7-3 13-2 18 2 5-4 11-5 18-2v28c-7-3-13-2-18 2-5-4-11-5-18-2zM228 56v28" />
      <path d="M210 98h36" stroke="#9CA3AF" />
      <path d="M58 24c20-14 44-14 64-1M122 23l-1-9M122 23l-9 1M150 24c20-14 44-14 64-1M214 23l-1-9M214 23l-9 1" />
    </g>
  </Art>
)
