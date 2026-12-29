import tpl from '@/app/home/HomeTemplate.module.css';
import { WORLD_DOTS } from './worldDots';

// Decorative world map behind the markets section. It is hidden from assistive technology, and the text carries the content.
const MARKETS = [
  { name: 'Pakistan', lon: 69.3, lat: 30.4 },
  { name: 'Germany', lon: 10.5, lat: 51.2 },
  { name: 'United Kingdom', lon: -1.5, lat: 52.5 },
  { name: 'Netherlands', lon: 5.3, lat: 52.1 },
  { name: 'France', lon: 2.2, lat: 46.2 },
  { name: 'Italy', lon: 12.5, lat: 42.5 },
  { name: 'Spain', lon: -3.7, lat: 40.4 },
  { name: 'Poland', lon: 19.1, lat: 52.1 },
  { name: 'UAE', lon: 54.4, lat: 24.4 },
  { name: 'Saudi Arabia', lon: 45.1, lat: 23.9 },
  { name: 'Qatar', lon: 51.2, lat: 25.3 },
  { name: 'Kuwait', lon: 47.9, lat: 29.4 },
];

const toX = (lon: number) => ((lon + 170) / 360) * 100;
const toY = (lat: number) => ((75 - lat) / 133) * 100;

// One path draws every dot, so the page stays light.
const DOT_PATH = WORLD_DOTS.map(([x, y]) => `M${x} ${(y * 0.37).toFixed(2)}h.3v.3h-.3z`).join('');

export default function HomeDotMap() {
  return (
    <div className={tpl.mapWrap} aria-hidden="true">
      <div className={tpl.mapBox}>
        <svg className={tpl.mapSvg} viewBox="0 0 100 37" preserveAspectRatio="none">
          <path d={DOT_PATH} fill="rgba(255,255,255,0.45)" />
        </svg>
        {MARKETS.map((m, i) => (
          <span
            key={m.name}
            className={tpl.glow}
            style={{
              left: `${toX(m.lon).toFixed(2)}%`,
              top: `${toY(m.lat).toFixed(2)}%`,
              animationDelay: `${(-i * 0.37).toFixed(2)}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
