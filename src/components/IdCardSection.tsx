import ProfileCard from './vendor/reactbits/ProfileCard';
import { MagicCard } from './vendor/magicui/MagicCard';
import { SectionHeading } from './SectionHeading';
import { idCard, profileFacts } from '../data/site';

/**
 * Ace ID profile card — a ReactBits Profile Card that tilts with the pointer
 * and catches the light, standing in for the old commit feed.
 */
export function IdCardSection() {
  return (
    <section className="section id-card-section" id="id-card" aria-labelledby="id-card-title">
      <div className="container">
        <SectionHeading
          id="id-card-title"
          index="02"
          label="ID card"
          title="Ace Yash,"
          accent="on file"
          meta="Ace ID profile card — tilt it"
        />

        <div className="id-card-grid">
          <ProfileCard
            avatarUrl={idCard.avatar}
            miniAvatarUrl={idCard.avatar}
            name={idCard.name}
            title={idCard.title}
            handle={idCard.handle}
            status={idCard.status}
            statusColor={idCard.statusColor}
            contactText="Email"
            onContactClick={() => {
              window.location.href = `mailto:${idCard.email}`;
            }}
            theme="light"
            radius={0}
            holo={0.55}
            glare={0.45}
            tiltStrength={10}
            parallax={6}
          />

          <MagicCard className="id-card-facts-card">
          <dl className="about-facts id-card-facts">
            {profileFacts.map((fact) => (
              <div className="fact" key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>
                  {fact.href ? (
                    <a
                      href={fact.href}
                      {...(fact.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      {fact.value}
                    </a>
                  ) : (
                    fact.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
          </MagicCard>
        </div>
      </div>
    </section>
  );
}
