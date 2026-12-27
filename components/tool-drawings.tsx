'use client'

import { useSyncExternalStore } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'
const subscribe = (onChange: () => void) => {
  const query = window.matchMedia(QUERY)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}
/** True when the visitor has asked their system for less motion. */
const useStill = () => useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => false)

const n = (value: number) => value.toFixed(1);
const steps = (count: number) => Array.from({ length: count + 1 }, (_, i) => i / count);

/* A point load rolls along a beam. The bending moment triangle below follows Pab/L. */
const L0 = 30;
const L1 = 290;
const loadPositions = steps(40).map((t) => L0 + 14 + ((1 - Math.cos(t * 2 * Math.PI)) / 2) * (L1 - L0 - 28));
const momentShape = (x: number) =>
  `${L0},92 ${n(x)},${n(92 + (190 * (x - L0) * (L1 - x)) / (L1 - L0) ** 2)} ${L1},92`;

function MovingLoad({ still }: { still: boolean }) {
  return (
    <>
      <polygon points={momentShape(160)} className="fill-signal/20 stroke-signal" strokeWidth="1.5">
        {!still && <animate attributeName="points" dur="7s" repeatCount="indefinite" values={loadPositions.map(momentShape).join(';')} />}
      </polygon>
      <path d={`M${L0} 72H${L1}V84H${L0}Z`} className="fill-well stroke-ink-2" strokeWidth="1.5" />
      <path d={`M${L0} 84l-8 13h16zM${L1} 84l-8 13h16z`} className="fill-surface stroke-ink-2" strokeWidth="1.5" />
      <g transform={still ? 'translate(160 0)' : undefined}>
        {!still && (
          <animateTransform attributeName="transform" type="translate" dur="7s" repeatCount="indefinite" values={loadPositions.map((x) => `${n(x)} 0`).join(';')} />
        )}
        <path d="M0 28V68M-5 59L0 69L5 59" fill="none" className="stroke-steel" strokeWidth="2.5" />
        <text y="20" textAnchor="middle" className="fill-steel text-[13px] font-semibold">P</text>
      </g>
    </>
  );
}

/* A load rolls along a beam, which bends under it. The shear diagram steps where the load stands. */
const bentBeam = (x: number) => {
  const a = (x - L0) / (L1 - L0);
  return `M${L0} 62Q${n(L0 + (L1 - L0) * (0.35 + 0.3 * a))} ${n(62 + 128 * a * (1 - a))} ${L1} 62`;
};
const loadTip = (x: number) => {
  const a = (x - L0) / (L1 - L0);
  return `${n(x)} ${n(54 + 256 * (a * (1 - a)) ** 2)}`;
};
const shearSteps = (x: number) => {
  const a = (x - L0) / (L1 - L0);
  return `M${L0} 122V${n(122 - 30 * (1 - a))}H${n(x)}V${n(122 + 30 * a)}H${L1}V122Z`;
};

function RollingBeam({ still }: { still: boolean }) {
  return (
    <>
      <path d={shearSteps(130)} className="fill-steel/20 stroke-steel" strokeWidth="1.5" strokeLinejoin="round">
        {!still && <animate attributeName="d" dur="8s" repeatCount="indefinite" values={loadPositions.map(shearSteps).join(';')} />}
      </path>
      <path d={`M${L0} 122H${L1}`} className="stroke-ink-3" strokeWidth="1" />
      <path d={bentBeam(130)} fill="none" className="stroke-ink-2" strokeWidth="6">
        {!still && <animate attributeName="d" dur="8s" repeatCount="indefinite" values={loadPositions.map(bentBeam).join(';')} />}
      </path>
      <path d={`M${L0} 66l-8 13h16zM${L1} 66l-8 13h16z`} className="fill-surface stroke-ink-2" strokeWidth="1.5" />
      <g transform={`translate(${loadTip(130)})`}>
        {!still && <animateTransform attributeName="transform" type="translate" dur="8s" repeatCount="indefinite" values={loadPositions.map(loadTip).join(';')} />}
        <path d="M0 -38V0M-6 -10L0 0L6 -10" fill="none" className="stroke-signal" strokeWidth="2.5" />
        <circle cy="-38" r="5" className="fill-signal" />
      </g>
    </>
  );
}

/* A beam section: the stirrup draws itself, then the bars drop in. */
const SECTION_BARS = [[139, 40, 4], [181, 40, 4], [140, 121, 7], [160, 121, 7], [180, 121, 7]];

function SteelSection({ still }: { still: boolean }) {
  return (
    <>
      <rect x="120" y="20" width="80" height="120" className="fill-ink/10 stroke-ink-2" strokeWidth="2" />
      <rect x="131" y="31" width="58" height="98" rx="6" fill="none" pathLength={1} className="stroke-warn" strokeWidth="3" strokeDasharray={still ? undefined : '1 1'}>
        {!still && <animate attributeName="stroke-dashoffset" dur="6s" repeatCount="indefinite" values="1;0;0;1" keyTimes="0;0.35;0.92;1" />}
      </rect>
      {SECTION_BARS.map(([cx, cy, r], i) => (
        <circle key={cx} cx={cx} cy={cy} r={r} className={i < 2 ? 'fill-steel' : 'fill-signal'}>
          {!still && <animate attributeName="r" dur="6s" repeatCount="indefinite" values={`0;0;${r * 1.3};${r};${r};0`} keyTimes={`0;${0.35 + i * 0.05};${0.4 + i * 0.05};${0.44 + i * 0.05};0.92;1`} />}
        </circle>
      ))}
    </>
  );
}

/* A four-storey frame swaying in its first mode. */
const frameAt = (sway: number) => {
  const level = (i: number) => ({ y: 132 - i * 29, dx: sway * Math.sin((i / 4) * (Math.PI / 2)) });
  const columns = [105, 160, 215].map((x) => 'M' + [0, 1, 2, 3, 4].map((i) => `${n(x + level(i).dx)} ${level(i).y}`).join('L'));
  const beams = [1, 2, 3, 4].map((i) => `M${n(105 + level(i).dx)} ${level(i).y}L${n(215 + level(i).dx)} ${level(i).y}`);
  return [...columns, ...beams].join('');
};
const swayFrames = steps(24).map((t) => frameAt(18 * Math.sin(t * 2 * Math.PI)));

function SwayingFrame({ still }: { still: boolean }) {
  return (
    <>
      <path d={frameAt(0)} fill="none" className="stroke-line-strong" strokeWidth="1.5" strokeDasharray="4 4" />
      <path d={frameAt(still ? 14 : 0)} fill="none" className="stroke-steel" strokeWidth="2.5" strokeLinejoin="round">
        {!still && <animate attributeName="d" dur="2.6s" repeatCount="indefinite" values={swayFrames.join(';')} />}
      </path>
      <path d="M70 132H250" className="stroke-ink-2" strokeWidth="2" />
      <path d="M80 144h22l6 -8l8 16l8 -20l8 22l8 -16l8 10l6 -4h86" fill="none" className="stroke-signal" strokeWidth="1.5" pathLength={1}>
        {!still && (
          <>
            <set attributeName="stroke-dasharray" to="0.35 0.65" />
            <animate attributeName="stroke-dashoffset" dur="2.6s" repeatCount="indefinite" from="1" to="0" />
          </>
        )}
      </path>
    </>
  );
}

const DRAWINGS = { load: MovingLoad, force: SwayingFrame, beam: RollingBeam, rebar: SteelSection }

/** The moving drawings from sasa.engineer. */
export function ToolDrawing({ name }: { name: keyof typeof DRAWINGS }) {
  const still = useStill()
  const Drawing = DRAWINGS[name]
  return (
    <svg viewBox="0 0 320 160" aria-hidden="true" className="h-40 w-full sm:h-44">
      <Drawing still={still} />
    </svg>
  )
}
