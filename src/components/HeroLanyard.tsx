import { lazy, Suspense } from 'react';

const Lanyard = lazy(() => import('./vendor/reactbits/Lanyard'));

/**
 * The hero ID card: a React Bits Lanyard (three.js physics) that swings on its
 * strap and flips to the back face. Lazy-loaded so three.js stays out of the
 * initial bundle; the fallback reserves the same space.
 */
export function HeroLanyard() {
  return (
    <div className="lanyard-stage">
      <Suspense fallback={<div className="lanyard-fallback" aria-hidden="true" />}>
        <Lanyard
          frontImage="/id-card-front.svg"
          backImage="/id-card-back.svg"
          orientation="portrait"
          finish="glossy"
          cardColor="#111111"
          metal="graphite"
          strapColor="#111111"
          anchor="center"
          size={0.62}
          strapLength={0.42}
          interactive
          intro
        />
      </Suspense>
    </div>
  );
}
