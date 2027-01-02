import { Glass } from 'glisse';
import { ArrowUp01Icon } from './vendor/hugeicons-animated/arrow-up-01';
import { ArrowUpRight01Icon } from './vendor/hugeicons-animated/arrow-up-right-01';
import { MailOpenIcon } from './vendor/hugeicons-animated/mail-open';
import { LineHoverLink } from './vendor/vengeance/LineHoverLink';
import { GithubIcon, InstagramIcon } from './icons';
import { ChatRoundLineIcon } from '@solar-icons/react/linear/chat-round-line';
import { site } from '../data/site';

/** Brand footer: an orange panel with pill-labelled contact cards, a giant wordmark and emoji stickers. */
export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-panel">
        <div className="footer-grid">
          <Glass className="footer-card">
            <span className="footer-pill">open to work</span>
            <p className="footer-value">Web products, interfaces &amp; Android</p>
          </Glass>

          <Glass className="footer-card">
            <span className="footer-pill">based in</span>
            <p className="footer-value">Ramnagar, Varanasi, India</p>
            <LineHoverLink className="footer-link" variant="slide" href="https://maps.google.com/?q=Ramnagar,+Varanasi,+Uttar+Pradesh" target="_blank" rel="noopener noreferrer">
              Google Maps <ArrowUpRight01Icon size={14} aria-hidden="true" />
            </LineHoverLink>
          </Glass>

          <Glass className="footer-card">
            <span className="footer-pill">contact</span>
            <a className="footer-value footer-value--link" href={`mailto:${site.email}`}>
              <MailOpenIcon size={22} aria-hidden="true" />
              {site.email}
            </a>
            <ul className="footer-socials" aria-label="Social profiles">
              <li>
                <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <GithubIcon size={18} />
                </a>
              </li>
              <li>
                <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <InstagramIcon size={18} />
                </a>
              </li>
              <li>
                <a href={site.intridium} target="_blank" rel="noopener noreferrer" aria-label="Intridium">
                  <ChatRoundLineIcon size={18} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href={site.aceBase} target="_blank" rel="noopener noreferrer" aria-label="The Ace Base">
                  <ArrowUpRight01Icon size={18} />
                </a>
              </li>
            </ul>
          </Glass>
        </div>

        <p className="footer-wordmark" aria-hidden="true">Ace Yash</p>

        <div className="footer-bottom">
          <span suppressHydrationWarning>
            © {year} Ace Yash ·{' '}
            <LineHoverLink variant="double" href={site.aceBase} target="_blank" rel="noopener noreferrer">
              The Ace Base
            </LineHoverLink>
          </span>
          <a className="to-top" href="#top">
            Back to top
            <ArrowUp01Icon size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
