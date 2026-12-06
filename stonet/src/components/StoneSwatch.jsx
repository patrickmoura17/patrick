import { useId } from "react";
import { varietyById } from "../data.js";

function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255].map((x) => x.toFixed(3));
}

// Draws a stone surface with SVG noise filters: a cloudy base layer plus
// contour-line veins (or speckles for granites). No photos are used.
export default function StoneSwatch({ varietyId, seed = 1, finish, className = "", rounded = true }) {
  const v = varietyById[varietyId];
  const id = "s" + useId().replace(/[^a-zA-Z0-9]/g, "");
  if (!v) return null;
  const [vr, vg, vb] = hexToRgb(v.vein);
  const [fx, fy] = v.freq;
  const s = v.strength;
  const matte = finish && /honed|matte|brushed|tumbled|cleft|flamed|leathered|sandblasted|bush/i.test(finish);
  const veinTable = v.speckle
    ? `0 0 0 0 0 0 ${s} ${s} 0`
    : (() => {
        // Thin contour bands of the noise field read as veins; a second,
        // fainter band adds secondary veining.
        const t = Array(31).fill(0);
        t[14] = s * 0.55; t[15] = s; t[16] = s * 0.55;
        t[21] = s * 0.35;
        return t.join(" ");
      })();

  return (
    <svg className={`swatch ${rounded ? "swatch-rounded" : ""} ${className}`} viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label={`${v.name} surface`}>
      <defs>
        <filter id={`${id}c`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency={`${fx * 2} ${fy * 0.8}`} numOctaves="3" seed={seed + 7} />
          <feColorMatrix type="matrix" values={`0 0 0 0 ${vr} 0 0 0 0 ${vg} 0 0 0 0 ${vb} 0.5 0 0 0 -0.18`} />
        </filter>
        <filter id={`${id}v`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type={v.speckle ? "turbulence" : "fractalNoise"} baseFrequency={`${fx} ${fy}`} numOctaves="5" seed={seed} />
          <feColorMatrix type="matrix" values={`0 0 0 0 ${vr} 0 0 0 0 ${vg} 0 0 0 0 ${vb} 1 0 0 0 0`} />
          <feComponentTransfer>
            <feFuncA type="table" tableValues={veinTable} />
          </feComponentTransfer>
          <feGaussianBlur stdDeviation={v.speckle ? 0.3 : 0.45} />
        </filter>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity={matte ? 0.04 : 0.28} />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity={matte ? 0.05 : 0.12} />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill={v.base} />
      <rect width="400" height="300" filter={`url(#${id}c)`} />
      <rect width="400" height="300" filter={`url(#${id}v)`} />
      <rect width="400" height="300" fill={`url(#${id}g)`} />
    </svg>
  );
}
