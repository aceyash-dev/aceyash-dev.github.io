import ClickSpark from './vendor/reactbits/ClickSpark';
import ShinyText from './vendor/reactbits/ShinyText';
import Dither from './vendor/reactbits/Dither';
import { BorderBeam } from './vendor/magicui/BorderBeam';
import { NoiseTexture } from './vendor/magicui/NoiseTexture';
import { Glass } from 'glisse';
import { ArrowDown01Icon } from './vendor/hugeicons-animated/arrow-down-01';
import { ArrowUpRight01Icon } from './vendor/hugeicons-animated/arrow-up-right-01';
import { Buildings3Icon } from '@solar-icons/react/linear/buildings-3';
import { CodeIcon } from '@solar-icons/react/linear/code';
import { MapPointIcon } from '@solar-icons/react/linear/map-point';
import { RotatingText } from './vendor/reactbits/RotatingText';
import { SheenPill } from './SheenPill';
import { site } from '../data/site';

/**
 * Editorial hero: milk canvas, ReactBits Dither wave backdrop, oversized
 * Instrument Serif headline, MagicUI NumberTicker metrics, and a Glisse
 * Liquid Glass portrait badge.
 */
export function Hero() {
  return (
    <ClickSpark
      className="hero-spark"
      sparkColor={['#111111', '#111111', '#111111']}
      sparkSize={9}
      sparkRadius={26}
      sparkCount={8}
      sparkWidth={1.3}
      duration={480}
    >
      <header className="hero" id="top">
        <div className="hero-crt" aria-hidden="true">
          <Dither
            waveColor="#111111"
            backgroundColor="transparent"
            ditherMode="bayer"
            pixelSize={3}
            waveSpeed={0.04}
            waveAmplitude={0.32}
            enableMouseInteraction
            mouseEffect="ripple"
            clickRipple
          />
        </div>
        <div className="hero-inner" data-glisse-backdrop>
          <div className="hero-copy">
            <SheenPill>
              <span className="status-dot" aria-hidden="true" />
              Founder &amp; CEO, The Ace Base
            </SheenPill>

            <h1>
              I build
              <br />
              <em>
                <ShinyText color="#111111" shineColor="#eaeae4" speed={3} delay={1.5} shineWidth={60}>
                  software.
                </ShinyText>
              </em>
            </h1>

            <p className="hero-sub">
              <strong>Ace Yash</strong> is a developer and founder of{' '}
              <a className="inline-link" href={site.aceBase} target="_blank" rel="noopener noreferrer">
                The Ace Base
              </a>
              . I build web products, identity tools, and Android software.
            </p>

            <div className="hero-ctas">
              <a className="btn btn--solid" href="#work">
                View work
                <ArrowDown01Icon size={17} aria-hidden="true" />
              </a>
              <a className="btn btn--ghost" href={`mailto:${site.email}`}>
                Get in touch
                <ArrowUpRight01Icon size={17} aria-hidden="true" />
              </a>
            </div>

            <div className="hero-meta">
              <span>
                <MapPointIcon size={16} aria-hidden="true" />
                Varanasi, India
              </span>
              <span>
                <Buildings3Icon size={16} aria-hidden="true" />
                Founder &amp; CEO, The Ace Base
              </span>
              <span>
                <CodeIcon size={16} aria-hidden="true" />
                <RotatingText texts={['React', 'TypeScript', 'Node.js', 'Go', 'Rust']} interval={2400} />
              </span>
            </div>
          </div>

          <div className="portrait-wrap">
            <span className="portrait-ring" aria-hidden="true" />
            <figure className="portrait-arch" style={{ position: 'relative' }}>
              <img
                src="/me.jpg"
                width={460}
                height={460}
                alt="White flame emblem — Ace Yash's personal mark for The Ace Base"
              />
              <NoiseTexture frequency={0.9} octaves={4} slope={0.09} noiseOpacity={0.6} />
              <BorderBeam size={200} duration={12} colorFrom="#111111" colorTo="#eaeae4" />
            </figure>
            <Glass className="portrait-card glisse-portrait-card">
              <b>The Ace Base</b>
              <span>
                <a href={site.aceBase} target="_blank" rel="noopener noreferrer">
                  ace-base.cc
                </a>
                <ArrowUpRight01Icon size={13} aria-hidden="true" />
              </span>
            </Glass>
          </div>
        </div>

        <span className="hero-scroll" aria-hidden="true">
          Scroll <ArrowDown01Icon size={13} aria-hidden="true" />
        </span>
      </header>
    </ClickSpark>
  );
}
