import { ExternalLink, MessageCircleHeart, Phone, Siren } from 'lucide-react';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Button } from '../components/Button';
import { GlassCard } from '../components/GlassCard';
import strings from '../data/strings.json';
import { useJourney } from '../hooks/useJourney';
import { routes } from '../navigation';
import { contactsOfType, telHref, type ContactType, type HelpContact } from '../services/content';

const s = strings.help;

const PROFESSIONALS: ContactType[] = ['midwife', 'doctor', 'psychologist'];

export default function GetHelp() {
  const journey = useJourney();
  const { hash } = useLocation();
  const professionals: ContactType[] = journey === 'loss' ? ['loss-support', ...PROFESSIONALS] : PROFESSIONALS;
  const hasEmergency = contactsOfType('emergency').length > 0;

  // Results link straight to the professionals section
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start' });
  }, [hash]);

  return (
    <div className="page-container max-w-3xl space-y-6">
      <header>
        <h1 className="text-3xl font-semibold sm:text-4xl">{s.heading}</h1>
        <p className="mt-3 text-lg text-muted">{s.intro}</p>
      </header>

      <section aria-labelledby="urgent" className="rounded-card bg-plum p-6 text-atmo-pearl shadow-lift sm:p-8">
        <div className="flex items-start gap-3">
          <Siren className="mt-1 h-6 w-6 flex-none text-atmo-pink" aria-hidden />
          <div>
            <h2 id="urgent" className="text-xl font-semibold text-atmo-pearl">
              {s.urgentTitle}
            </h2>
            <p className="mt-2">{hasEmergency ? s.urgentText : s.noVerifiedEmergency}</p>
            <div className="mt-4 space-y-3">
              {contactsOfType('emergency').map((c) => (
                <ContactActions key={c.name} contact={c} onDark />
              ))}
            </div>
          </div>
        </div>
      </section>

      <div id="professionals" className="scroll-mt-6 space-y-6">
        {professionals.map((type) => (
          <HelpSection key={type} type={type} />
        ))}
      </div>
      <HelpSection type="emergency" />
      <HelpSection type="crisis" />

      <GlassCard className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <MessageCircleHeart className="mt-1 h-6 w-6 flex-none text-accent" aria-hidden />
          <div>
            <h2 className="text-lg font-semibold">{s.wordsTitle}</h2>
            <p className="text-muted">{s.wordsText}</p>
          </div>
        </div>
        <Button to={routes.sayit} variant="secondary" className="flex-none">
          {s.wordsButton}
        </Button>
      </GlassCard>
    </div>
  );
}

function HelpSection({ type }: { type: ContactType }) {
  const section = s.sections[type];
  const contacts = contactsOfType(type);
  return (
    <GlassCard as="section" aria-labelledby={`help-${type}`}>
      <h2 id={`help-${type}`} className="text-xl font-semibold">
        {section.title}
      </h2>
      {contacts.length === 0 ? (
        <p className="mt-2 text-muted">{section.guidance}</p>
      ) : (
        <ul className="mt-4 space-y-4">
          {contacts.map((c) => (
            <li key={c.name} className="rounded-soft bg-surface-strong/60 p-4">
              <p className="font-heading font-medium">{c.name}</p>
              {c.description && <p className="mt-1 text-muted">{c.description}</p>}
              <div className="mt-3">
                <ContactActions contact={c} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </GlassCard>
  );
}

function ContactActions({ contact, onDark = false }: { contact: HelpContact; onDark?: boolean }) {
  return (
    <div className="flex flex-wrap gap-3">
      {contact.phone && (
        <Button href={telHref(contact.phone)} icon={<Phone className="h-5 w-5" aria-hidden />} className={onDark ? '!bg-atmo-pearl !text-plum' : ''}>
          {s.call} {contact.phone}
        </Button>
      )}
      {contact.website && (
        <Button href={contact.website} external variant="secondary" icon={<ExternalLink className="h-5 w-5" aria-hidden />}>
          {s.website}
          <span className="sr-only">{s.opensNewTab}</span>
        </Button>
      )}
    </div>
  );
}
