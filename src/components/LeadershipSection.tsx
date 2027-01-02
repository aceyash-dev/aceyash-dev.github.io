import Dither from './vendor/reactbits/Dither';
import { BorderBeam } from './vendor/magicui/BorderBeam';
import { NoiseTexture } from './vendor/magicui/NoiseTexture';
import { ArrowRightUpIcon } from '@solar-icons/react/linear/arrow-right-up';
import { Buildings3Icon } from '@solar-icons/react/linear/buildings-3';
import { GlobalIcon } from '@solar-icons/react/linear/global';
import { DocumentTextIcon } from '@solar-icons/react/linear/document-text';
import { site } from '../data/site';

/**
 * Leadership — The Ace Base. Dark full-bleed moment backed by
 * ReactBits Dither waves and framed with MagicUI BorderBeam.
 */
export function LeadershipSection() {
  return (
    <section className="section" id="ace-base" aria-labelledby="ace-base-title" style={{ borderTop: 'none', paddingTop: 0 }}>
      <div className="container">
        <div className="leadership">
          <BorderBeam size={320} duration={14} colorFrom="#111111" colorTo="#c8c8c2" />
          <div className="leadership__bg leadership__dither" aria-hidden="true">
            <Dither
              waveColor="#111111"
              backgroundColor="#111111"
              ditherMode="bayer"
              pixelSize={3}
              waveSpeed={0.03}
              waveAmplitude={0.36}
              enableMouseInteraction
              mouseEffect="reveal"
              clickRipple
            />
          </div>
          <NoiseTexture className="grain grain--panel" frequency={0.75} octaves={5} slope={0.07} noiseOpacity={0.5} />
          <div className="leadership__inner">
            <p className="eyebrow"><b style={{ color: '#c8c8c2' }}>03</b> — Leadership</p>

            <h2 id="ace-base-title">
              The company behind <em>the work.</em>
            </h2>

            <p>
              The Ace Base is an independent technology company founded by Ace Yash. It builds web applications
              and developer software. Ace Yash leads product and engineering.
            </p>

            <div className="leadership__links">
              <a className="btn btn--dark" href={site.aceBase} target="_blank" rel="noopener noreferrer">
                <Buildings3Icon size={17} aria-hidden="true" />
                ace-base.cc
                <ArrowRightUpIcon size={15} aria-hidden="true" />
              </a>
              <a className="btn btn--on-dark" href={site.docs} target="_blank" rel="noopener noreferrer">
                <DocumentTextIcon size={17} aria-hidden="true" />
                Documentation
                <ArrowRightUpIcon size={15} aria-hidden="true" />
              </a>
            </div>

            <div className="leadership__role">
              <GlobalIcon size={17} aria-hidden="true" />
              <span>
                <b>Ace Yash — Founder &amp; CEO.</b> Software &amp; digital infrastructure, from
                Ramnagar, Varanasi, India.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
