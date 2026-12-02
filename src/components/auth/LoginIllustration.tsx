/** Decorative composition for the login panel: tilted lesson cards linked by straight lines. */
const Dots = ({ x, y, cols, rows }: { x: number; y: number; cols: number; rows: number }) => (
  <g opacity="0.5">
    {Array.from({ length: cols * rows }).map((_, i) => (
      <circle key={i} cx={x + (i % cols) * 19} cy={y + Math.floor(i / cols) * 19} r="1.4" fill="currentColor" />
    ))}
  </g>
);

const Node = ({ cx, cy }: { cx: number; cy: number }) => (
  <g>
    <circle cx={cx} cy={cy} r="14" fill="currentColor" opacity="0.18" />
    <circle cx={cx} cy={cy} r="7" fill="currentColor" />
  </g>
);

export default function LoginIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 700 380" className={className} fill="none" stroke="currentColor" aria-hidden="true">
      <Dots x={560} y={100} cols={6} rows={4} />
      <Dots x={420} y={320} cols={6} rows={3} />
      {/* video card (top center) */}
      <g strokeWidth="1.6">
        <path d="M340 0 H560 L490 145 H230 Z" fill="currentColor" fillOpacity="0.1" strokeOpacity="0.85" />
        <path d="M330 35 H385 L370 80 H315 Z" strokeWidth="2" />
        <path d="M342 47 L358 57 L338 67 Z" fill="currentColor" stroke="none" />
        <path d="M405 45 H490 M400 60 H480 M395 75 H450" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.7" />
        <path d="M345 115 H470" strokeOpacity="0.5" />
      </g>
      {/* reading card (bottom left) */}
      <g strokeWidth="1.6">
        <path d="M75 175 H300 L235 290 H5 Z" fill="currentColor" fillOpacity="0.1" strokeOpacity="0.85" />
        <path d="M80 215 Q95 205 110 213 Q125 205 140 215 L135 245 Q120 237 105 245 Q90 237 75 245 Z M110 213 L105 245" strokeWidth="2" />
        <path d="M165 218 H240 M160 233 H215" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.7" />
      </g>
      {/* completion card (bottom right) */}
      <g strokeWidth="1.6">
        <path d="M415 180 H630 L565 292 H350 Z" fill="currentColor" fillOpacity="0.1" strokeOpacity="0.85" />
        <path d="M425 215 H470 L460 252 H415 Z" strokeWidth="2" />
        <path d="M430 234 L440 243 L456 225" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M495 222 H570 M490 238 H545" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.7" />
      </g>
      {/* straight connections */}
      <g strokeWidth="2.2" strokeLinecap="round">
        <path d="M100 345 L150 282 H300 L390 142 H550 L610 60 H665" />
        <path d="M610 60 H680" strokeOpacity="0.4" />
      </g>
      <Node cx={150} cy={282} />
      <Node cx={390} cy={142} />
      <Node cx={610} cy={60} />
    </svg>
  );
}
