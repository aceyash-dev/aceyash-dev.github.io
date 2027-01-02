import { useCallback, useState } from 'react';
import { Terminal } from './vendor/magicui/Terminal';
import { CopyButton } from './vendor/animate-ui/CopyButton';
import { GlowBorderCard } from './vendor/vengeance/GlowBorderCard';
import AccordionGallery from './vendor/reactbits/AccordionGallery';
import { ArrowUpRight01Icon } from './vendor/hugeicons-animated/arrow-up-right-01';
import { SectionHeading } from './SectionHeading';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { projects, site, type Project } from '../data/site';

const ecosystemNodes = [
  { name: 'Ace ID', meta: 'OIDC & Passkeys', href: site.aceId },
  { name: 'AIDC', meta: 'Developer Console', href: site.aceConsole },
  { name: 'SDK', meta: 'Nine platforms', href: `${site.docs}projects/ace-id-sdk` },
  { name: 'CLI', meta: 'aid 2.2.2', href: `${site.docs}projects/aid-cli` },
  { name: 'Docs', meta: 'Technical Guides', href: site.docs }
];

function ProjectVisual({ id }: { id: string }) {
  if (id === 'ace-base') {
    return (
      <div className="project-bento-visual">
        <div className="ecosystem-nodes">
          {ecosystemNodes.map((node) => (
            <a
              key={node.name}
              className="ecosystem-node"
              href={node.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="ecosystem-node__name">
                {node.name}
                <ArrowUpRight01Icon size={13} aria-hidden="true" />
              </span>
              <span className="ecosystem-node__meta">{node.meta}</span>
            </a>
          ))}
        </div>
      </div>
    );
  }

  if (id === 'ace-id') {
    return (
      <div className="mock mock--signin">
        <span className="mock__eyebrow">identity.ace-base.cc</span>
        <span className="mock__action">
          Continue with Ace ID
          <ArrowUpRight01Icon size={14} aria-hidden="true" />
        </span>
        <span className="mock__meta">OpenID Connect · PKCE · passkeys</span>
      </div>
    );
  }

  if (id === 'aidc') {
    return (
      <div className="mock mock--console">
        <span className="mock__eyebrow">console.ace-base.cc</span>
        <ul className="mock__list">
          <li>OAuth &amp; OIDC clients</li>
          <li>Redirect URLs &amp; credentials</li>
          <li>App branding &amp; activity</li>
          <li>REST API &amp; MCP server</li>
        </ul>
      </div>
    );
  }

  if (id === 'ace-id-sdk') {
    return (
      <div className="terminal-wrap">
        <div className="terminal-copy-float">
          <CopyButton content="npm i ace-id" label="Copy npm install command" />
        </div>
        <Terminal
          title="ace-id"
          lines={[
            { type: 'cmd', text: 'npm i ace-id' },
            { type: 'out', text: 'adding ace-id@0.2.7' },
            { type: 'success', text: 'ready — issuer identity.ace-base.cc' }
          ]}
        />
      </div>
    );
  }

  if (id === 'aid-cli') {
    return (
      <div className="terminal-wrap">
        <Terminal
          title="aid"
          lines={[
            { type: 'cmd', text: 'curl -fsSL https://dl.ace-base.cc/aid/install.sh | sh' },
            { type: 'out', text: 'installed to ~/.local/bin/aid (v2.2.2)' },
            { type: 'cmd', text: 'aid login' },
            { type: 'success', text: 'signed in — aid whoami: @aceyash-dev' }
          ]}
        />
      </div>
    );
  }

  return null;
}

function ProjectDetail({ project, index }: { project: Project; index: number }) {
  const number = String(index + 1).padStart(2, '0');

  return (
    <GlowBorderCard className="project-frame">
      <article className="project project--featured project-detail" aria-live="polite">
        <a
          className="project__arrow"
          href={project.href}
          {...(project.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          aria-label={`Open ${project.name}`}
        >
          <ArrowUpRight01Icon size={20} aria-hidden="true" />
        </a>

        <div className="project-bento-main">
          <div className="project__top">
            <span className="project__index">/{number}</span>
            <span className="project__category">{project.category}</span>
          </div>

          <h3>{project.name}</h3>
          <p className="project__tagline">{project.tagline}</p>
          <p className="project__desc">{project.description}</p>
          <p className="project__role">
            <b>Role —</b> {project.role}
          </p>

          <div className="project__foot">
            <ul className="chips" aria-label={`${project.name} stack`}>
              {project.stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
            <span className="project__links">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  className="project__link"
                  href={link.href}
                  {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  {link.label}
                  <ArrowUpRight01Icon size={14} aria-hidden="true" />
                </a>
              ))}
            </span>
          </div>
        </div>

        <ProjectVisual id={project.id} />
      </article>
    </GlowBorderCard>
  );
}

/**
 * Selected public work as a React Bits Accordion Gallery: hover or focus a
 * panel to expand it, and the detail card below follows the open panel.
 */
export function ProjectGrid() {
  const [active, setActive] = useState(0);
  const narrow = useMediaQuery('(max-width: 52rem)');
  const project = projects[Math.min(active, projects.length - 1)];

  const items = projects.map((item) => ({
    image: item.cover,
    label: item.name,
    alt: `${item.name} — ${item.category}`,
    link: item.href
  }));

  const onActiveChange = useCallback((index: number) => setActive(index), []);

  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <div className="container">
        <SectionHeading
          id="work-title"
          index="01"
          label="Work"
          title="Selected"
          accent="work"
          meta="Products, infrastructure, and studio craft."
        />

        <AccordionGallery
          items={items}
          defaultIndex={0}
          height={narrow ? 520 : 440}
          gap={narrow ? 8 : 10}
          radius={narrow ? 16 : 20}
          expandRatio={narrow ? 0.46 : 0.5}
          orientation={narrow ? 'vertical' : 'horizontal'}
          trigger="hover"
          showLabels
          grayscale={false}
          accentColor="#f5f5f2"
          overlayColor="#111111"
          textColor="#f5f5f2"
          parallax={0.5}
          tilt={6}
          onActiveChange={onActiveChange}
          className="projects-gallery"
        />

        <ProjectDetail project={project} index={active} />
      </div>
    </section>
  );
}
