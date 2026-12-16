import { useId } from "react";
import "./SunArc.css";

// Solbue: dagen går fra øst (venstre) til vest (høyre).
// Den gule delen viser når leiligheten har sol, og sola glir dit når siden åpnes.
const DAY_START = 6;
const DAY_END = 22;
const W = 320;
const H = 180;
const CX = 160;
const CY = 150;
const R = 118;

function point(hour: number, radius = R): [number, number] {
  const angle = (Math.PI * (DAY_END - hour)) / (DAY_END - DAY_START);
  return [CX + radius * Math.cos(angle), CY - radius * Math.sin(angle)];
}

function arcPath(from: number, to: number) {
  const [x0, y0] = point(from);
  const [x1, y1] = point(to);
  return `M${x0.toFixed(1)},${y0.toFixed(1)} A${R},${R} 0 0 1 ${x1.toFixed(1)},${y1.toFixed(1)}`;
}

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

interface Props {
  from: number;
  to: number;
  // Leilighetens plassering, så vinduet kan markeres i blokka
  floor?: number;
  column?: number;
}

const FLOORS = 5;
const COLS = 4;
const WIN_W = 8;
const WIN_H = 7;
const GAP_X = 4;
const GAP_Y = 4;
const PAD = 5;
const BLOCK_W = PAD * 2 + COLS * WIN_W + (COLS - 1) * GAP_X;
const BLOCK_H = PAD * 2 + FLOORS * WIN_H + (FLOORS - 1) * GAP_Y;

export default function SunArc({ from, to, floor, column }: Props) {
  const skyId = useId();
  const [sx, sy] = point((from + to) / 2);
  const still = prefersReducedMotion();

  const sun = (
    <>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <line
            key={deg}
            x1={15 * Math.cos(rad)}
            y1={15 * Math.sin(rad)}
            x2={21 * Math.cos(rad)}
            y2={21 * Math.sin(rad)}
            className="sun-arc__ray"
          />
        );
      })}
      <circle r="12" className="sun-arc__sun" />
    </>
  );

  return (
    <svg
      className="sun-arc"
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Sol ca. kl. ${from}–${to}`}
    >
      <defs>
        <linearGradient id={skyId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#eaf2ff" />
          <stop offset="1" stopColor="#fff8e6" />
        </linearGradient>
      </defs>

      <path
        d={`M${CX - R},${CY} A${R},${R} 0 0 1 ${CX + R},${CY} Z`}
        fill={`url(#${skyId})`}
      />
      <path d={arcPath(DAY_START, DAY_END)} className="sun-arc__day" />
      <path d={arcPath(from, to)} className="sun-arc__sunny" />

      {[10, 14, 18].map((h) => {
        const [x, y] = point(h, R - 18);
        return (
          <text key={h} x={x} y={y + 4} className="sun-arc__tick">
            kl. {h}
          </text>
        );
      })}

      <line x1="12" y1={CY} x2={W - 12} y2={CY} className="sun-arc__ground" />
      <g transform={`translate(${CX - BLOCK_W / 2},${CY - BLOCK_H})`}>
        <rect
          width={BLOCK_W}
          height={BLOCK_H}
          rx="2"
          className="sun-arc__block"
        />
        {Array.from({ length: FLOORS }, (_, r) =>
          Array.from({ length: COLS }, (_, c) => {
            const f = FLOORS - r;
            const isHome = f === floor && c + 1 === column;
            return (
              <rect
                key={`${r}-${c}`}
                x={PAD + c * (WIN_W + GAP_X)}
                y={PAD + r * (WIN_H + GAP_Y)}
                width={WIN_W}
                height={WIN_H}
                className={
                  isHome ? "sun-arc__window is-home" : "sun-arc__window"
                }
              />
            );
          }),
        )}
      </g>
      <text x="16" y={CY + 22} className="sun-arc__dir">
        Øst
      </text>
      <text x={W - 16} y={CY + 22} className="sun-arc__dir" textAnchor="end">
        Vest
      </text>

      {still ? (
        <g transform={`translate(${sx},${sy})`}>{sun}</g>
      ) : (
        <g>
          {sun}
          <animateMotion
            dur="1.6s"
            fill="freeze"
            path={arcPath(from, to)}
            keyPoints="0;0.5"
            keyTimes="0;1"
            calcMode="spline"
            keySplines="0.4 0 0.2 1"
          />
        </g>
      )}
    </svg>
  );
}
