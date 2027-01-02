/**
 * Bencho "Stacked bars" (https://bencho.dev/blocks/stacked-bars), by Lorenzo Cabra
 * (https://github.com/cabralorenzo/bencho, MIT).
 *
 * Adapted for this portfolio: one series of commit counts instead of four stacked
 * sources, real data instead of the demo generator, the Day/Week switch is gone,
 * and the colours come from the site's tokens. The hover ring, the dimming of the
 * other columns and the gliding tooltip follow the upstream block.
 */
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import './StackedBars.css';

export type StackedBar = {
  /** Full label, used in the tooltip. */
  label: string;
  /** Short axis label. */
  short: string;
  value: number;
};

type StackedBarsProps = {
  bars: StackedBar[];
  title: string;
  unit?: string;
  height?: number;
};

export function StackedBars({ bars, title, unit = 'commits', height = 92 }: StackedBarsProps) {
  const [at, setAt] = useState<number | null>(null);
  const [seen, setSeen] = useState(false);
  const root = useRef<HTMLDivElement | null>(null);
  const plot = useRef<HTMLDivElement | null>(null);
  const n = bars.length;

  useEffect(() => {
    const el = root.current;
    if (!el || seen) return;
    if (typeof IntersectionObserver === 'undefined') {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [seen]);

  if (!n) return null;

  const max = Math.max(1, ...bars.map((bar) => bar.value));
  const total = bars.reduce((sum, bar) => sum + bar.value, 0);
  const cur = at !== null && at < n ? bars[at] : null;

  const pick = (event: React.PointerEvent) => {
    const rect = plot.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const index = Math.floor(((event.clientX - rect.left) / rect.width) * n);
    setAt(Math.max(0, Math.min(n - 1, index)));
  };

  const tipLeft = cur && at !== null ? Math.max(14, Math.min(86, ((at + 0.5) / n) * 100)) : 50;

  return (
    <div className="sb" ref={root}>
      <div className="sb-head">
        <span className="sb-title">{title}</span>
        <span className="sb-total">
          {cur ? `${cur.value} ${unit}` : `${total} ${unit}`}
        </span>
      </div>

      <div
        className="sb-plot"
        ref={plot}
        style={{ height }}
        onPointerDown={(event) => {
          try {
            event.currentTarget.setPointerCapture(event.pointerId);
          } catch {
            /* scripted pointer */
          }
          pick(event);
        }}
        onPointerMove={pick}
        onPointerUp={(event) => {
          try {
            event.currentTarget.releasePointerCapture(event.pointerId);
          } catch {
            /* scripted pointer */
          }
          if (event.pointerType !== 'mouse') setAt(null);
        }}
        onPointerCancel={() => setAt(null)}
        onPointerLeave={() => setAt(null)}
      >
        <span className="sb-base" />
        {bars.map((bar, index) => (
          <span
            key={index}
            className="sb-col"
            data-on={at === index || undefined}
            style={{ left: `${(index / n) * 100}%`, width: `${100 / n}%` }}
          >
            <span
              className="sb-bar"
              style={
                {
                  height: seen ? `${(bar.value / max) * 100}%` : '0%',
                  '--i': index
                } as CSSProperties
              }
            />
          </span>
        ))}
        {cur ? (
          <span className="sb-tip" style={{ left: `${tipLeft}%` }}>
            {cur.label} · {cur.value} {unit}
          </span>
        ) : null}
      </div>

      <div className="sb-axis" aria-hidden="true">
        <span>{bars[0].short}</span>
        <span>{bars[n - 1].short}</span>
      </div>
    </div>
  );
}
