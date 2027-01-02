import Magnet from './vendor/reactbits/Magnet';
import { CopyButton } from './vendor/animate-ui/CopyButton';
import { MagicCard } from './vendor/magicui/MagicCard';
import { ArrowUpRight01Icon } from './vendor/hugeicons-animated/arrow-up-right-01';
import { Mail01Icon } from './vendor/hugeicons-animated/mail-01';
import { Buildings3Icon } from '@solar-icons/react/linear/buildings-3';
import { ChatRoundLineIcon } from '@solar-icons/react/linear/chat-round-line';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';
import { GithubIcon, InstagramIcon } from './icons';
import { site } from '../data/site';

/** Contact — one clear ask, magnetic email CTA, and Animate UI CopyButton. */
export function ContactSection() {
  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeading
          id="contact-title"
          index="06"
          label="Contact"
          title="Say"
          accent="hello"
          meta="Projects and collaborations"
        />

        <Reveal>
          <p className="contact-head">
            Have a project?
            <br />
            <em>Let’s talk.</em>
          </p>
        </Reveal>

        <MagicCard className="contact-card">
        <div className="contact-foot">
          <div>
            <p className="contact-note">
              Email is the best way to reach me about projects and collaborations.
            </p>
            <div className="contact-alt">
              <a href={site.github} target="_blank" rel="noopener noreferrer">
                <GithubIcon size={16} />
                @aceyash-dev
              </a>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer">
                <InstagramIcon size={16} />
                {site.instagramHandle}
              </a>
              <a href={site.intridium} target="_blank" rel="noopener noreferrer">
                <ChatRoundLineIcon size={16} aria-hidden="true" />
                {site.intridiumHandle}
              </a>
              <a href={site.aceBase} target="_blank" rel="noopener noreferrer">
                <Buildings3Icon size={16} aria-hidden="true" />
                The Ace Base
              </a>
            </div>
          </div>

          <div className="contact-actions">
            <Magnet
              padding={90}
              magnetStrength={2.2}
              maxOffset={14}
              exclusive
              axis="both"
              wrapperClassName="magnet-wrap"
              innerClassName="magnet-inner"
            >
              <a className="btn btn--solid" style={{ fontSize: '1.05rem', padding: '1rem 1.6rem' }} href={`mailto:${site.email}`}>
                <Mail01Icon size={20} aria-hidden="true" />
                {site.email}
                <ArrowUpRight01Icon size={17} aria-hidden="true" />
              </a>
            </Magnet>
            <CopyButton content={site.email} label="Copy email address" className="animate-copy-btn--lg" />
          </div>
        </div>
        </MagicCard>
      </div>
    </section>
  );
}
