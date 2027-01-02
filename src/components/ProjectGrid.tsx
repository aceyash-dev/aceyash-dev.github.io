import { useState } from 'react';
import { SegmentedControl } from 'glisse';
import { ImmersiveCard } from './ImmersiveCard';
import { BorderBeam } from './vendor/magicui/BorderBeam';
import { BlurFade } from './vendor/magicui/BlurFade';
import { Terminal } from './vendor/magicui/Terminal';
import { CopyButton } from './vendor/animate-ui/CopyButton';
import { GlowBorderCard } from './vendor/vengeance/GlowBorderCard';
import { ArrowUpRight01Icon } from './vendor/hugeicons-animated/arrow-up-right-01';
import { SectionHeading } from './SectionHeading';
import { projects, site, type Project } from '../data/site';

const layoutClass: Record<string, string> = {
  'ace-base': 'project--featured'
};

const filterItems = [
  { value: 'all', label: 'All' },
  { value: 'ace-base', label: 'Studio' },
  { value: 'ace-id', label: 'Identity' },
  { value: 'aidc', label: 'Console' },
  { value: 'ace-id-sdk', label: 'SDK' },
  { value: 'aid-cli', label: 'CLI' }
];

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

function ProjectBody({ project, index }: { project: Project; index: number }) {
  const number = String(index + 1).padStart(2, '0');
  const isSplitLayout = project.id === 'ace-base';

  return (
    <>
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

        {!isSplitLayout ? <ProjectVisual id={project.id} /> : null}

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

      {isSplitLayout ? <ProjectVisual id={project.id} /> : null}
    </>
  );
}

/**
 * Selected public work with Glisse SegmentedControl filtering,
 * Vengeance UI GlowBorderCard frames and pointer-reactive ImmersiveCards.
 */
export function ProjectGrid() {
  const [filter, setFilter] = useState('all');
  const visibleProjects = filter === 'all' ? projects : projects.filter((p) => p.id === filter);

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

        <div className="glisse-filter-row">
          <SegmentedControl
            aria-label="Filter projects by category"
            items={filterItems}
            value={filter}
            onValueChange={(val) => setFilter(val || 'all')}
          />
        </div>

        <div className="projects">
          {visibleProjects.map((project, index) => (
            <BlurFade
              key={project.id}
              delay={index * 0.06}
              yOffset={14}
              className={filter === 'all' ? (layoutClass[project.id] ?? 'project--half') : 'project--featured'}
            >
              <GlowBorderCard className="project-frame">
                <ImmersiveCard
                  className={`project ${filter === 'all' ? (layoutClass[project.id] ?? 'project--half') : 'project--featured'}`}
                  spotlightColor="rgba(17, 17, 17, 0.28)"
                  maxTilt={4.5}
                >
                  {project.featured || filter !== 'all' ? (
                    <BorderBeam size={280} duration={11} colorFrom="#111111" colorTo="#eaeae4" />
                  ) : null}
                  <ProjectBody project={project} index={index} />
                </ImmersiveCard>
              </GlowBorderCard>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
